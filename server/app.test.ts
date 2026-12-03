import { test } from "node:test";
import assert from "node:assert/strict";
import { listedProducts, products } from "../shared/catalog.ts";
import { createStore } from "./store.ts";
import { createApp } from "./app.ts";
import type { AddressInfo } from "node:net";

async function withServer(
  run: (base: string, db: ReturnType<typeof createStore>) => Promise<void>,
) {
  const db = createStore(":memory:");
  const server = createApp(db).listen(0, "127.0.0.1");
  await new Promise<void>((resolve) => server.once("listening", resolve));
  try {
    await run(`http://127.0.0.1:${(server.address() as AddressInfo).port}`, db);
  } finally {
    await new Promise<void>((resolve, reject) =>
      server.close((err) => (err ? reject(err) : resolve())),
    );
    db.close();
  }
}

const post = (base: string, route: string, body: unknown) =>
  fetch(base + route, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

test("catalog serves the four products with server-side prices", () =>
  withServer(async (base) => {
    const catalog = await (await fetch(base + "/api/products")).json();
    assert.equal(catalog.products.length, 2);
    assert.deepEqual(
      catalog.products
        .filter((p: { category: string }) => p.category === "lunch-bags")
        .map((p: { size: string; capacityL: number }) => [p.size, p.capacityL]),
      [
        ["15L", 15],
        ["25L", 25],
      ],
    );
    assert.deepEqual(
      catalog.products.filter(
        (p: { category: string }) => p.category !== "lunch-bags",
      ),
      [],
    );
    assert.ok(
      catalog.products.every((p: { hidden?: boolean }) => !p.hidden),
    );
  }));

test("placeholder products stay hidden until they are listed", () => {
  assert.equal(products.length, 4);
  assert.deepEqual(
    listedProducts().map((product) => product.id),
    ["lunch-bag-15l", "lunch-bag-25l"],
  );
  assert.deepEqual(
    products
      .filter((product) => product.hidden)
      .map((product) => [product.id, product.category]),
    [
      ["the-yoga-sock", "yoga"],
      ["the-one-piece", "one-pieces"],
    ],
  );
});

test("the storefront no longer takes orders", () =>
  withServer(async (base) => {
    const response = await post(base, "/api/orders", {
      email: "demo@example.com",
      items: [{ productId: "lunch-bag-15l", variantId: "black", quantity: 1 }],
    });
    assert.equal(response.status, 404);
    assert.equal((await response.json()).error, "API endpoint not found.");
  }));

test("newsletter requires consent and saves duplicate emails only once", () =>
  withServer(async (base, db) => {
    assert.equal(
      (await post(base, "/api/newsletter", { email: "bad", consent: true }))
        .status,
      400,
    );
    assert.equal(
      (
        await post(base, "/api/newsletter", {
          email: "demo@example.com",
          consent: false,
        })
      ).status,
      400,
    );
    for (let i = 0; i < 2; i++)
      assert.equal(
        (
          await post(base, "/api/newsletter", {
            email: "DEMO@example.com",
            consent: true,
          })
        ).status,
        201,
      );
    assert.equal(
      db.prepare("SELECT count(*) AS count FROM subscribers").get()?.count,
      1,
    );
  }));

test("unknown API routes return JSON and malformed JSON is handled", () =>
  withServer(async (base) => {
    const missing = await fetch(base + "/api/not-found");
    assert.equal(missing.status, 404);
    assert.equal((await missing.json()).error, "API endpoint not found.");
    const malformed = await fetch(base + "/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{",
    });
    assert.equal(malformed.status, 400);
  }));

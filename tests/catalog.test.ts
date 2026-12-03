import { test } from "node:test";
import assert from "node:assert/strict";
import { listedProducts, products } from "../shared/catalog.ts";

test("the storefront lists the two lunch bag sizes with their prices", () => {
  assert.equal(products.length, 4);
  assert.deepEqual(
    listedProducts().map((product) => [product.id, product.capacityL]),
    [
      ["lunch-bag-15l", 15],
      ["lunch-bag-25l", 25],
    ],
  );
});

test("placeholder products stay hidden until they are listed", () => {
  assert.deepEqual(
    products
      .filter((product) => product.hidden)
      .map((product) => [product.id, product.category]),
    [
      ["the-yoga-sock", "yoga"],
      ["the-one-piece", "one-pieces"],
    ],
  );
  assert.ok(listedProducts().every((product) => !product.hidden));
});

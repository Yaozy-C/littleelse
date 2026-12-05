import { test } from "node:test";
import assert from "node:assert/strict";
import { seoForPath } from "../src/lib/route-seo.ts";

type GraphNode = Record<string, unknown> & { "@type"?: string };

function graphOf(jsonLd: unknown): GraphNode[] {
  return (jsonLd as { "@graph": GraphNode[] })["@graph"];
}

test("the home route has its own title, canonical and OG image", () => {
  const seo = seoForPath("https://littleelse.club", "/");
  assert.match(seo.title, /Insulated Lunch Bags/);
  assert.equal(seo.canonical, "https://littleelse.club/");
  assert.equal(seo.image, "https://littleelse.club/images/og.jpg");
});

test("the category route keeps its Product and FAQ graph", () => {
  const seo = seoForPath("https://littleelse.club/", "/lunch-bag");
  assert.equal(seo.canonical, "https://littleelse.club/lunch-bag");
  assert.deepEqual(
    graphOf(seo.jsonLd).map((node) => node["@type"]),
    ["Product", "FAQPage", "BreadcrumbList"],
  );
});

test("each PDP resolves to its own URL and Product schema", () => {
  const seo = seoForPath("https://littleelse.club", "/shop/lunch-bag-25l");
  assert.match(seo.title, /^25L Insulated Lunch Bag/);
  assert.equal(seo.canonical, "https://littleelse.club/shop/lunch-bag-25l");
  assert.deepEqual(
    graphOf(seo.jsonLd).map((node) => node["@type"]),
    ["Product", "BreadcrumbList"],
  );
});

test("a journal post gets an article canonical", () => {
  const seo = seoForPath("https://littleelse.club", "/journal/why-a-lunch-bag");
  assert.match(seo.title, /Why a lunch bag/);
  assert.equal(
    seo.canonical,
    "https://littleelse.club/journal/why-a-lunch-bag",
  );
  assert.equal(seo.type, "article");
});

test("an unknown route is noindex", () => {
  const seo = seoForPath("https://littleelse.club", "/not-a-page");
  assert.equal(seo.robots, "noindex,follow");
  assert.equal(seo.canonical, "https://littleelse.club/not-a-page");
});

import { test } from "node:test";
import assert from "node:assert/strict";
import { brandSeo, lunchBagSeo, productSeo, seoPages, tiktokShopSeo, workLunchBagSeo } from "../shared/seo.ts";
import { products } from "../shared/catalog.ts";
import { TIKTOK_PROFILE_URL, TIKTOK_SHOP_STORE_URL } from "../shared/tiktok-shop.ts";

type GraphNode = Record<string, unknown> & { "@type"?: string };

function graphOf(jsonLd: unknown): GraphNode[] {
  return (jsonLd as { "@graph": GraphNode[] })["@graph"];
}

test("the TikTok Shop page targets the brand + platform query", () => {
  const seo = tiktokShopSeo("https://littleelse.club/");
  assert.equal(seo.canonical, "https://littleelse.club/tiktok-shop");
  assert.match(seo.title, /^Little Else TikTok Shop/);
  assert.match(seo.description, /TikTok Shop/);

  const graph = graphOf(seo.jsonLd);
  assert.deepEqual(
    graph.map((node) => node["@type"]),
    ["WebPage", "ItemList", "FAQPage", "BreadcrumbList"],
  );
  const faq = graph.find((node) => node["@type"] === "FAQPage");
  assert.equal((faq?.mainEntity as unknown[]).length, 8);
  const webpage = graph.find((node) => node["@type"] === "WebPage");
  assert.deepEqual(webpage?.sameAs, [TIKTOK_SHOP_STORE_URL, TIKTOK_PROFILE_URL]);
});

test("the brand entity points at the official TikTok Shop store and profile", () => {
  const seo = brandSeo("https://littleelse.club/");
  const organization = graphOf(seo.jsonLd).find(
    (node) => node["@type"] === "Organization",
  );
  assert.deepEqual(organization?.sameAs, [TIKTOK_SHOP_STORE_URL, TIKTOK_PROFILE_URL]);
});

test("the work lunch bag page targets commutes, desk days and 12-hour shifts", () => {
  const seo = workLunchBagSeo("https://littleelse.club/");
  assert.equal(seo.canonical, "https://littleelse.club/lunch-bag-for-work");
  assert.match(seo.title, /^Lunch Bag for Work/);
  assert.match(seo.description, /12-hour shift/);

  const graph = graphOf(seo.jsonLd);
  assert.deepEqual(
    graph.map((node) => node["@type"]),
    ["WebPage", "FAQPage", "BreadcrumbList"],
  );
  const faq = graph.find((node) => node["@type"] === "FAQPage");
  assert.equal((faq?.mainEntity as unknown[]).length, 8);
  const webpage = graph.find((node) => node["@type"] === "WebPage");
  assert.equal(webpage?.name, "Lunch bag for work");
  assert.ok(seoPages.includes("/lunch-bag-for-work"));
});

test("the lunch bag page leads with the leak-proof promise", () => {
  const seo = lunchBagSeo("https://littleelse.club/");
  assert.equal(
    seo.title,
    "Insulated Lunch Bag 15L & 25L | Leak-Proof, Wipe-Clean",
  );
  assert.match(seo.description, /leak-proof PEVA/);
});

test("each PDP carries Product and BreadcrumbList schema with three colour offers", () => {
  const product = products.find((item) => item.id === "lunch-bag-15l");
  assert.ok(product);
  const seo = productSeo("https://littleelse.club/", product);
  assert.equal(seo.canonical, "https://littleelse.club/shop/lunch-bag-15l");
  assert.match(seo.title, /^15L Insulated Lunch Bag/);

  const graph = graphOf(seo.jsonLd);
  assert.deepEqual(
    graph.map((node) => node["@type"]),
    ["Product", "BreadcrumbList"],
  );
  const schemaProduct = graph.find((node) => node["@type"] === "Product");
  const offers = schemaProduct?.offers as Record<string, unknown>[];
  assert.equal(offers.length, 3);
  assert.deepEqual(
    offers.map((offer) => offer.sku),
    ["LE-LB-15-BLACK", "LE-LB-15-GREY", "LE-LB-15-NAVY"],
  );
  const breadcrumb = graph.find((node) => node["@type"] === "BreadcrumbList");
  assert.equal((breadcrumb?.itemListElement as unknown[]).length, 3);
});

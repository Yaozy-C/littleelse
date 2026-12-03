import { test } from "node:test";
import assert from "node:assert/strict";
import { brandSeo, seoPages, tiktokShopSeo, workLunchBagSeo } from "../shared/seo.ts";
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

import { test } from "node:test";
import assert from "node:assert/strict";
import { brandSeo, tiktokShopSeo } from "../shared/seo.ts";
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

import { test } from "node:test";
import assert from "node:assert/strict";
import {
  TIKTOK_PROFILE_URL,
  TIKTOK_SHOP_STORE_URL,
  resolveShopEntry,
  tiktokProductLink,
  tiktokProfileLink,
  withTikTokTracking,
} from "../shared/tiktok-shop.ts";

const lunchBag =
  "https://shop.tiktok.com/us/pdp/insulated-lunch-bag-with-adjustable-strap-pockets/1732716822971126256";

test("both lunch bag sizes resolve to the TikTok Shop listing", () => {
  assert.equal(tiktokProductLink("lunch-bag-15l"), lunchBag);
  assert.equal(tiktokProductLink("lunch-bag-25l"), lunchBag);
  assert.equal(tiktokProductLink("lunch-bag-15l", "black"), lunchBag);
});

test("products without a listing resolve to no link", () => {
  assert.equal(tiktokProductLink("the-yoga-sock"), null);
  assert.equal(tiktokProductLink("the-yoga-sock", "bone"), null);
  assert.equal(tiktokProductLink("unknown-product"), null);
});

test("variant-specific links win over the product default", () => {
  const entry = {
    default: "https://shop.tiktok.com/us/pdp/default/1",
    navy: "https://shop.tiktok.com/us/pdp/navy/2",
  };
  assert.equal(
    resolveShopEntry(entry, "navy"),
    "https://shop.tiktok.com/us/pdp/navy/2",
  );
  assert.equal(
    resolveShopEntry(entry, "grey"),
    "https://shop.tiktok.com/us/pdp/default/1",
  );
  assert.equal(
    resolveShopEntry(entry),
    "https://shop.tiktok.com/us/pdp/default/1",
  );
});

test("only http(s) links are accepted", () => {
  assert.equal(resolveShopEntry("javascript:alert(1)"), null);
  assert.equal(resolveShopEntry("   "), null);
  assert.equal(
    resolveShopEntry("https://shop.tiktok.com/us/pdp/x/1"),
    "https://shop.tiktok.com/us/pdp/x/1",
  );
});

test("tracking params are added to shop links only", () => {
  const tracked = new URL(withTikTokTracking(TIKTOK_SHOP_STORE_URL, "shop"));
  assert.equal(tracked.searchParams.get("utm_source"), "littleelse");
  assert.equal(tracked.searchParams.get("utm_campaign"), "shop");
  const short = "https://vt.tiktok.com/ZSabc/";
  assert.equal(withTikTokTracking(short, "shop"), short);
});

test("the official TikTok profile is configured", () => {
  assert.equal(tiktokProfileLink(), "https://www.tiktok.com/@littleelse.official");
  assert.equal(TIKTOK_PROFILE_URL, "https://www.tiktok.com/@littleelse.official");
});

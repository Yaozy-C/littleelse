import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const sitemap = readFileSync(new URL("../public/sitemap.xml", import.meta.url), "utf8");
const robots = readFileSync(new URL("../public/robots.txt", import.meta.url), "utf8");
const redirects = readFileSync(new URL("../public/_redirects", import.meta.url), "utf8");
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);

test("the sitemap is valid sitemaps.org XML with canonical HTTPS URLs", () => {
  assert.match(sitemap, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
  assert.match(
    sitemap,
    /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/,
  );
  assert.ok(locs.length >= 15, "expected at least 15 URLs");
  assert.equal(new Set(locs).size, locs.length, "sitemap contains duplicate URLs");
  for (const loc of locs) {
    assert.match(loc, /^https:\/\/littleelse\.club(\/|$)/, loc);
    assert.ok(!loc.includes("www."), loc);
    assert.ok(!loc.includes("http://"), loc);
    if (loc !== "https://littleelse.club/") {
      assert.ok(!loc.endsWith("/"), `trailing slash: ${loc}`);
    }
  }
  assert.equal(
    (sitemap.match(/<lastmod>/g) || []).length,
    locs.length,
    "every URL should have a lastmod",
  );
  assert.match(sitemap, /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);
});

test("robots.txt allows crawling and points at the canonical sitemap", () => {
  assert.match(robots, /User-agent: \*/);
  assert.match(robots, /Allow: \//);
  assert.match(robots, /Sitemap: https:\/\/littleelse\.club\/sitemap\.xml/);
  assert.ok(!/Disallow:\s*\//.test(robots));
});

test("mistyped sitemap URLs redirect instead of falling through to the SPA", () => {
  for (const path of [
    "/sitemap",
    "/sitemap.xml/",
    "/sitemap_index.xml",
    "/sitemap-index.xml",
  ]) {
    assert.ok(
      redirects.includes(`${path} /sitemap.xml 301`),
      `missing redirect for ${path}`,
    );
  }
  assert.ok(!/\/\*\s+\/index\.html\s+200/.test(redirects));
});

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const routes = [
  "/",
  "/shop",
  "/shop/lunch-bag-15l",
  "/shop/lunch-bag-25l",
  "/little-else",
  "/lunch-bag",
  "/lunch-bag-for-work",
  "/tiktok-shop",
  "/story",
  "/journal",
  "/journal/what-we-leave-out",
  "/journal/why-a-lunch-bag",
  "/journal/one-piece-one-decision",
  "/sizes",
  "/help",
];

const site = (process.env.VITE_SITE_URL || "https://littleelse.club").replace(
  /\/+$/,
  "",
);
const root = process.cwd();
const serverEntry = pathToFileURL(
  resolve(root, "dist-ssr/entry-server.js"),
).href;
const { render, seoForPath } = await import(serverEntry);

const template = await readFile(resolve(root, "dist/index.html"), "utf8");
const rootMarker = '<div id="root"></div>';
const seoMarker = /<!-- SEO_START -->[\s\S]*?<!-- SEO_END -->/;

if (!template.includes(rootMarker)) {
  throw new Error("Missing #root marker in dist/index.html");
}
if (!seoMarker.test(template)) {
  throw new Error("Missing SEO_START / SEO_END markers in index.html");
}

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

function headFor(seo) {
  const tags = [
    `<title>${escapeHtml(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtml(seo.description)}" />`,
    `<meta name="robots" content="${escapeHtml(seo.robots || "index,follow")}" />`,
    `<link rel="canonical" href="${escapeHtml(seo.canonical)}" />`,
    `<meta property="og:title" content="${escapeHtml(seo.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(seo.description)}" />`,
    `<meta property="og:type" content="${escapeHtml(seo.type || "website")}" />`,
    `<meta property="og:url" content="${escapeHtml(seo.canonical)}" />`,
    `<meta property="og:image" content="${escapeHtml(seo.image)}" />`,
    `<meta property="og:site_name" content="Little Else" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(seo.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(seo.image)}" />`,
  ];
  if (seo.jsonLd) {
    tags.push(
      `<script type="application/ld+json" id="page-jsonld">${JSON.stringify(
        seo.jsonLd,
      ).replace(/</g, "\\u003c")}</script>`,
    );
  }
  return tags.join("\n    ");
}

for (const route of routes) {
  const seo = seoForPath(site, route);
  const appHtml = render(route);
  const html = template
    .replace(seoMarker, `<!-- SEO_START -->\n    ${headFor(seo)}\n    <!-- SEO_END -->`)
    .replace(rootMarker, `<div id="root">${appHtml}</div>`);
  const routePath = route === "/" ? "" : route.replace(/^\/+/, "");
  const outputPath = resolve(root, "dist", routePath, "index.html");
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, html);
  console.log(`prerendered ${route} -> ${outputPath.replace(root + "/", "")}`);
}

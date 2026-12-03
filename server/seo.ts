import { brandSeo, lunchBagSeo } from "../shared/seo.ts";

type Seo = {
  title: string;
  description: string;
  canonical: string;
  image: string;
  type: string;
  jsonLd: object;
};

export function seoForPath(path: string, site: string): Seo | null {
  if (path === "/little-else") return brandSeo(site);
  if (path === "/lunch-bag") return lunchBagSeo(site);
  return null;
}

const esc = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export function injectSeo(html: string, seo: Seo) {
  const json = JSON.stringify(seo.jsonLd).replace(/</g, "\\u003c");
  const head = `
    <title>${esc(seo.title)}</title>
    <meta name="description" content="${esc(seo.description)}" />
    <link rel="canonical" href="${esc(seo.canonical)}" />
    <meta name="robots" content="index,follow" />
    <meta property="og:title" content="${esc(seo.title)}" />
    <meta property="og:description" content="${esc(seo.description)}" />
    <meta property="og:type" content="${esc(seo.type)}" />
    <meta property="og:url" content="${esc(seo.canonical)}" />
    <meta property="og:image" content="${esc(seo.image)}" />
    <meta property="og:site_name" content="Little Else" />
    <meta property="og:locale" content="en_US" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(seo.title)}" />
    <meta name="twitter:description" content="${esc(seo.description)}" />
    <meta name="twitter:image" content="${esc(seo.image)}" />
    <script id="page-jsonld" type="application/ld+json">${json}</script>`;

  return html
    .replace(/<title>[\s\S]*?<\/title>/, "")
    .replace(/<meta name="description"[^>]*>/, "")
    .replace(/<meta property="og:(?:title|description|type|url|image)"[^>]*>/g, "")
    .replace(/<meta name="twitter:[^"]*"[^>]*>/g, "")
    .replace("</head>", `${head}\n  </head>`);
}

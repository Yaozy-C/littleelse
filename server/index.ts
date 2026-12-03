import { resolve } from "node:path";
import { existsSync, readFileSync } from "node:fs";
import express from "express";
import { listedProducts } from "../shared/catalog.ts";
import { createStore } from "./store.ts";
import { createApp } from "./app.ts";
import { injectSeo, seoForPath } from "./seo.ts";
const db = createStore(
  resolve(process.env.DATA_DIR || ".data", "little-else.sqlite"),
);
const app = createApp(db);
const dist = resolve("dist");
const indexPath = resolve(dist, "index.html");
const indexHtml = existsSync(indexPath) ? readFileSync(indexPath, "utf8") : null;

if (indexHtml) {
  app.get("/robots.txt", (req, res) => {
    const site =
      process.env.SITE_URL || `${req.protocol}://${req.get("host")}`;
    res
      .type("text/plain")
      .send(`User-agent: *\nAllow: /\nSitemap: ${site.replace(/\/+$/, "")}/sitemap.xml\n`);
  });

  app.get("/sitemap.xml", (req, res) => {
    const site = (
      process.env.SITE_URL || `${req.protocol}://${req.get("host")}`
    ).replace(/\/+$/, "");
    const paths = [
      "/",
      "/shop",
      "/little-else",
      "/lunch-bag",
      ...listedProducts().map((product) => `/shop/${product.id}`),
      "/story",
      "/journal",
      "/journal/why-a-lunch-bag",
      "/journal/what-we-leave-out",
      "/journal/a-lunch-somewhere",
      "/sizes",
      "/help",
    ];
    const body = paths
      .map(
        (path) =>
          `  <url><loc>${site}${path === "/" ? "/" : path}</loc></url>`,
      )
      .join("\n");
    res
      .type("application/xml")
      .send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`);
  });

  app.use(express.static(dist));
  app.get("/{*path}", (req, res) => {
    const site =
      process.env.SITE_URL || `${req.protocol}://${req.get("host")}`;
    const seo = seoForPath(req.path, site);
    if (seo) {
      res.type("html").send(injectSeo(indexHtml, seo));
      return;
    }
    res.sendFile(indexPath);
  });
}
const port = Number(process.env.PORT || 3001);
const server = app.listen(port, "127.0.0.1", () =>
  console.log(
    `Little Else API + production storefront: http://127.0.0.1:${port}`,
  ),
);
for (const signal of ["SIGINT", "SIGTERM"] as const)
  process.on(signal, () => {
    server.close(() => {
      db.close();
      process.exit(0);
    });
  });

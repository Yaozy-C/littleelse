export type SeoData = {
  title: string;
  description: string;
  canonical: string;
  image: string;
  type?: string;
  robots?: string;
  jsonLd?: object;
};

export function siteUrl() {
  const env = (import.meta as unknown as { env?: Record<string, string> }).env;
  const configured = env?.VITE_SITE_URL;
  return (configured || window.location.origin).replace(/\/+$/, "");
}

function setMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export function applySeo(data: SeoData) {
  document.title = data.title;

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    document.head.appendChild(canonical);
  }
  canonical.href = data.canonical;

  setMeta("name", "description", data.description);
  setMeta("name", "robots", data.robots || "index,follow");
  setMeta("property", "og:title", data.title);
  setMeta("property", "og:description", data.description);
  setMeta("property", "og:type", data.type || "website");
  setMeta("property", "og:url", data.canonical);
  setMeta("property", "og:image", data.image);
  setMeta("property", "og:site_name", "Little Else");
  setMeta("property", "og:locale", "en_US");
  setMeta("name", "twitter:card", "summary_large_image");
  setMeta("name", "twitter:title", data.title);
  setMeta("name", "twitter:description", data.description);
  setMeta("name", "twitter:image", data.image);

  const existing = document.getElementById("page-jsonld");
  if (existing) existing.remove();
  if (data.jsonLd) {
    const script = document.createElement("script");
    script.id = "page-jsonld";
    script.type = "application/ld+json";
    script.text = JSON.stringify(data.jsonLd).replace(/</g, "\\u003c");
    document.head.appendChild(script);
  }
}

export type RouteName =
  | "home"
  | "story"
  | "brand-seo"
  | "journal"
  | "shop"
  | "lunch-bag"
  | "work-lunch-bag"
  | "tiktok-shop"
  | "product"
  | "sizes"
  | "help"
  | "not-found";

export type Route = {
  name: RouteName;
  id?: string;
  color?: string;
  slug?: string;
};

/**
 * Parse a pathname + search string into a route. On the server the caller
 * passes the path explicitly; in the browser it defaults to window.location.
 */
export function parsePath(input?: string): Route {
  const raw =
    input ??
    (typeof window === "undefined"
      ? "/"
      : window.location.pathname + window.location.search);
  const [pathname, search] = raw.split("?");
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path === "/") return { name: "home" };
  if (path.startsWith("/shop/")) {
    return {
      name: "product",
      id: path.slice("/shop/".length),
      color: new URLSearchParams(search).get("color") || undefined,
    };
  }
  if (path.startsWith("/products/")) {
    return {
      name: "product",
      id: path.slice("/products/".length),
      color: new URLSearchParams(search).get("color") || undefined,
    };
  }
  if (path === "/little-else") return { name: "brand-seo" };
  if (path === "/lunch-bag") return { name: "lunch-bag" };
  if (path === "/lunch-bag-for-work") return { name: "work-lunch-bag" };
  if (path === "/tiktok-shop") return { name: "tiktok-shop" };
  if (path.startsWith("/journal/")) {
    return { name: "journal", slug: path.slice("/journal/".length) };
  }
  if (path === "/journal") return { name: "journal" };
  if (path === "/story") return { name: "story" };
  if (path === "/shop") return { name: "shop" };
  if (path === "/sizes") return { name: "sizes" };
  if (path === "/help") return { name: "help" };
  return { name: "not-found" };
}

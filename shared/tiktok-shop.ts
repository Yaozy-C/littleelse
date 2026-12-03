/**
 * Hand-off from the Little Else storefront to TikTok Shop.
 *
 * The site is a lookbook: every Buy button opens the matching TikTok Shop
 * listing, where the cart, payment, shipping and returns live. Nothing is
 * added to a bag here.
 *
 * To change a link, edit TIKTOK_SHOP_PRODUCT_LINKS or TIKTOK_SHOP_STORE_URL.
 * A plain string covers every colour of a product. Use an object keyed by
 * variant id when each colour has its own listing:
 *
 *   "lunch-bag-15l": {
 *     default: "https://shop.tiktok.com/us/pdp/...",
 *     navy: "https://shop.tiktok.com/us/pdp/...",
 *   },
 *
 * An empty entry renders the product as "Coming soon" instead of a dead link.
 * Product links can be copied in TikTok Shop Seller Center:
 * Products → the product → Share / Copy link.
 */

export type TikTokLinkEntry = string | Record<string, string>;

/** Official TikTok account, linked from the footer and the TikTok Shop page. */
export const TIKTOK_PROFILE_HANDLE = "@littleelse.official";
export const TIKTOK_PROFILE_URL =
  "https://www.tiktok.com/@littleelse.official";

/** Storefront link, shown in the site footer. */
export const TIKTOK_SHOP_STORE_URL =
  "https://shop.tiktok.com/us/store/little-else/7494812022539388400";

export const TIKTOK_SHOP_PRODUCT_LINKS: Record<string, TikTokLinkEntry> = {
  /* One TikTok Shop listing carries both sizes; 15L / 25L and the colour are
     picked inside TikTok Shop. Replace with a dedicated listing if one exists. */
  "lunch-bag-15l":
    "https://shop.tiktok.com/us/pdp/insulated-lunch-bag-with-adjustable-strap-pockets/1732716822971126256",
  "lunch-bag-25l":
    "https://shop.tiktok.com/us/pdp/insulated-lunch-bag-with-adjustable-strap-pockets/1732716822971126256",
  /* Placeholder products with no TikTok Shop listing yet. */
  "the-yoga-sock": "",
  "the-one-piece": "",
};

/** Only http(s) links are accepted, so a bad entry cannot reach the page. */
export function normalizeShopLink(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  try {
    const url = new URL(trimmed);
    return url.protocol === "https:" || url.protocol === "http:"
      ? trimmed
      : null;
  } catch {
    return null;
  }
}

/** Resolve a product entry: variant link first, then the shared default. */
export function resolveShopEntry(
  entry: TikTokLinkEntry | undefined,
  variantId?: string,
): string | null {
  if (typeof entry === "string") return normalizeShopLink(entry);
  if (!entry) return null;
  return (
    normalizeShopLink(variantId ? entry[variantId] : undefined) ??
    normalizeShopLink(entry.default)
  );
}

export function tiktokProductLink(
  productId: string,
  variantId?: string,
): string | null {
  return resolveShopEntry(TIKTOK_SHOP_PRODUCT_LINKS[productId], variantId);
}

export function tiktokStoreLink(): string | null {
  return normalizeShopLink(TIKTOK_SHOP_STORE_URL);
}

export function tiktokProfileLink(): string | null {
  return normalizeShopLink(TIKTOK_PROFILE_URL);
}

const TRACKED_HOSTS = new Set(["shop.tiktok.com", "www.tiktok.com"]);

/**
 * Tag traffic that came from this site. Short share links are left alone so
 * the redirect they carry is not disturbed.
 */
export function withTikTokTracking(url: string, campaign = "site"): string {
  try {
    const parsed = new URL(url);
    if (!TRACKED_HOSTS.has(parsed.hostname)) return url;
    parsed.searchParams.set("utm_source", "littleelse");
    parsed.searchParams.set("utm_medium", "referral");
    parsed.searchParams.set("utm_campaign", campaign);
    return parsed.toString();
  } catch {
    return url;
  }
}

/**
 * TikTok Shop links open in a new tab on desktop and in the same tab on
 * phones, where the universal link is more likely to open the TikTok app.
 */
export function tiktokLinkTarget(): "_blank" | "_self" {
  if (typeof window === "undefined") return "_blank";
  return window.matchMedia("(max-width: 720px), (pointer: coarse)").matches
    ? "_self"
    : "_blank";
}


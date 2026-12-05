import { listedProducts, products } from "../../shared/catalog";
import {
  brandSeo,
  lunchBagSeo,
  productSeo,
  tiktokShopSeo,
  workLunchBagSeo,
} from "../../shared/seo";
import { getJournalPost } from "../journal";
import type { SeoData } from "./seo";
import { parsePath } from "./routes";

type PageSeo = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: string;
};

const pages: Record<string, PageSeo> = {
  home: {
    title: "Little Else — Insulated Lunch Bags, 15L & 25L",
    description:
      "Little Else is an accessories label for the hours in between. The insulated lunch bag comes in 15L and 25L, in Black, Grey and Navy. From $13.",
    path: "/",
    image: "/images/og.jpg",
  },
  story: {
    title: "Our story — Little Else",
    description:
      "Why Little Else makes accessories, what we leave out, and the hours in between.",
    path: "/story",
    image: "/images/og.jpg",
  },
  journal: {
    title: "Field notes on lunch and the hours between — Little Else",
    description:
      "Notes from the Little Else studio on lunch, work and the hours in between: what we pack, what we leave out, and how to look after the bag.",
    path: "/journal",
    image: "/images/og.jpg",
  },
  shop: {
    title: "Shop Lunch Bags — 15L & 25L | Little Else",
    description:
      "The Little Else lunch bag in 15L and 25L, Black, Grey and Navy. Leak-proof PEVA lining, removable strap, structured base. Buy on TikTok Shop from $13.",
    path: "/shop",
    image: "/images/og-lunch-bag.jpg",
  },
  sizes: {
    title: "15L vs 25L Lunch Bag: Which Size? — Little Else",
    description:
      "Compare the 15L and 25L Little Else lunch bag: capacities, dimensions, what fits in each, and which size to take for work, the gym and travel.",
    path: "/sizes",
    image: "/images/og-lunch-bag.jpg",
  },
  help: {
    title: "Lunch Bag Care: Cleaning, Smells, Ice Packs — Little Else",
    description:
      "How to clean a PEVA lunch bag, stop it smelling, use an ice pack and store it. Care, food-safety notes and policies for the Little Else insulated lunch bag.",
    path: "/help",
    image: "/images/og-lunch-bag.jpg",
  },
};

function notFound(site: string, input: string): SeoData {
  const path = (input.split("?")[0] || "/").replace(/\/+$/, "") || "/";
  return {
    title: "Page not found — Little Else",
    description:
      "That page is not here. Shop the insulated lunch bag, compare 15L and 25L, or read the care guide.",
    canonical: `${site}${path}`,
    image: `${site}/images/og.jpg`,
    robots: "noindex,follow",
  };
}

/**
 * The single source of truth for a route's head, used by both the browser
 * (applySeo) and the build-time prerenderer.
 */
export function seoForPath(site: string, input: string): SeoData {
  const base = site.replace(/\/+$/, "");
  const route = parsePath(input);

  if (route.name === "brand-seo") return brandSeo(base);
  if (route.name === "lunch-bag") return lunchBagSeo(base);
  if (route.name === "work-lunch-bag") return workLunchBagSeo(base);
  if (route.name === "tiktok-shop") return tiktokShopSeo(base);

  if (route.name === "product") {
    const product = route.id
      ? listedProducts(products).find((item) => item.id === route.id)
      : undefined;
    if (!product) return notFound(base, input);
    return productSeo(base, product);
  }

  if (route.name === "journal" && route.slug) {
    const post = getJournalPost(route.slug);
    if (!post) return notFound(base, input);
    return {
      title: `${post.title} — Little Else`,
      description: post.excerpt,
      canonical: `${base}/journal/${post.slug}`,
      image: `${base}${post.image}`,
      type: "article",
    };
  }

  if (route.name === "not-found") return notFound(base, input);
  const page = pages[route.name];
  if (!page) return notFound(base, input);
  return {
    title: page.title,
    description: page.description,
    canonical: `${base}${page.path}`,
    image: `${base}${page.image ?? "/images/og.jpg"}`,
    type: page.type ?? "website",
  };
}

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import {
  products as initialProducts,
  fromPrice,
  money,
  defaultVariantId,
  listedProducts,
  type Product,
} from "../shared/catalog";
import { Modal } from "./components/Modal";
import { ProductImage } from "./components/ProductImage";
import { BrandPage } from "./components/BrandPage";
import { BrandSeoPage } from "./components/BrandSeoPage";
import { HomePage } from "./components/HomePage";
import { JournalPage } from "./components/JournalPage";
import { JournalPostPage } from "./components/JournalPostPage";
import { ShopPage } from "./components/ShopPage";
import { ProductPage } from "./components/ProductPage";
import { QuickView } from "./components/QuickView";
import { SizeGuide } from "./components/SizeGuide";
import { HelpPage } from "./components/HelpPage";
import { LunchBagSeoPage } from "./components/LunchBagSeoPage";
import { WorkLunchBagSeoPage } from "./components/WorkLunchBagSeoPage";
import { TikTokShopPage } from "./components/TikTokShopPage";
import { Footer, Header, type RouteName } from "./components/Layout";
import { useMotionSystem } from "./lib/motion";
import { applySeo, siteUrl } from "./lib/seo";
import { getJournalPost } from "./journal";
import { brandSeo, lunchBagSeo, productSeo, tiktokShopSeo, workLunchBagSeo } from "../shared/seo";

type Panel = "search" | null;
type Route = { name: RouteName; id?: string; color?: string; slug?: string };

function parsePath(): Route {
  const raw = window.location.pathname + window.location.search;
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

export default function App() {
  const products = initialProducts;
  const [route, setRoute] = useState<Route>(parsePath);
  const [panel, setPanel] = useState<Panel>(null);
  const [quickView, setQuickView] = useState<{ product: Product; variantId?: string } | null>(null);
  const [variant, setVariant] = useState("ink");
  const [query, setQuery] = useState("");
  const [colorSelections, setColorSelections] = useState<Record<string, string>>({});
  const firstRender = useRef(true);

  useMotionSystem();

  const routeProduct =
    route.name === "product" && route.id
      ? listedProducts(products).find((p) => p.id === route.id)
      : undefined;

  useEffect(() => {
    const sync = () => {
      setRoute(parsePath());
      setPanel(null);
    };
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  useEffect(() => {
    const legacy = window.location.hash;
    if (!legacy.startsWith("#/")) return;
    window.history.replaceState(null, "", legacy.slice(1));
    setRoute(parsePath());
    setPanel(null);
  }, []);

  useEffect(() => {
    if (route.name === "product" && route.id) {
      const product = initialProducts.find((p) => p.id === route.id);
      if (product) {
        const valid = route.color
          ? product.variants.some((v) => v.id === route.color)
          : false;
        setVariant(
          valid && route.color
            ? route.color
            : colorSelections[product.id] || defaultVariantId(product),
        );
      }
    }
    if (!firstRender.current) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    firstRender.current = false;
    // route changes are the trigger; colorSelections is only a fallback.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [route]);

  useEffect(() => {
    const site = siteUrl();
    const home = `${site}/`;
    const post = route.slug ? getJournalPost(route.slug) : undefined;

    if (route.name === "brand-seo") {
      applySeo(brandSeo(site));
      return;
    }
    if (route.name === "lunch-bag") {
      applySeo(lunchBagSeo(site));
      return;
    }
    if (route.name === "work-lunch-bag") {
      applySeo(workLunchBagSeo(site));
      return;
    }
    if (route.name === "tiktok-shop") {
      applySeo(tiktokShopSeo(site));
      return;
    }
    if (route.name === "not-found" || (route.name === "product" && !routeProduct)) {
      applySeo({
        title: "Page not found — Little Else",
        description:
          "That page is not here. Shop the insulated lunch bag, compare 15L and 25L, or read the care guide.",
        canonical: `${site}${window.location.pathname}`,
        image: `${site}/images/og.jpg`,
        robots: "noindex,follow",
      });
      return;
    }

    const base = {
      canonical: home,
      image: `${site}/images/og.jpg`,
      type: "website",
    };

    if (route.name === "product" && routeProduct) {
      applySeo(productSeo(site, routeProduct));
      return;
    }
    if (route.name === "journal" && post) {
      applySeo({
        ...base,
        title: `${post.title} — Little Else`,
        description: post.excerpt,
        canonical: `${site}/journal/${post.slug}`,
        type: "article",
      });
      return;
    }

    const pages: Record<string, { title: string; description: string; path: string }> = {
      home: {
        title: "Little Else — Insulated Lunch Bags, 15L & 25L",
        description:
          "Little Else is an accessories label for the hours in between. The insulated lunch bag comes in 15L and 25L, in Black, Grey and Navy. From $13.",
        path: "/",
      },
      story: {
        title: "Our story — Little Else",
        description:
          "Why Little Else makes accessories, what we leave out, and the hours in between.",
        path: "/story",
      },
      journal: {
        title: "Field notes on lunch and the hours between — Little Else",
        description:
          "Notes from the Little Else studio on lunch, work and the hours in between: what we pack, what we leave out, and how to look after the bag.",
        path: "/journal",
      },
      shop: {
        title: "Shop Lunch Bags — 15L & 25L | Little Else",
        description:
          "The Little Else lunch bag in 15L and 25L, Black, Grey and Navy. Leak-proof PEVA lining, removable strap, structured base. Buy on TikTok Shop from $13.",
        path: "/shop",
      },
      sizes: {
        title: "15L vs 25L Lunch Bag: Which Size? — Little Else",
        description:
          "Compare the 15L and 25L Little Else lunch bag: capacities, dimensions, what fits in each, and which size to take for work, the gym and travel.",
        path: "/sizes",
      },
      help: {
        title: "Lunch Bag Care: Cleaning, Smells, Ice Packs — Little Else",
        description:
          "How to clean a PEVA lunch bag, stop it smelling, use an ice pack and store it. Care, food-safety notes and policies for the Little Else insulated lunch bag.",
        path: "/help",
      },
    };
    const page = pages[route.name] || pages.home;
    applySeo({
      ...base,
      title: page.title,
      description: page.description,
      canonical: `${site}${page.path}`,
    });
  }, [route.name, routeProduct, route.slug]);

  const searchResults = listedProducts(products).filter((p) =>
    `${p.name} ${p.size} ${p.capacityL} litres ${p.fitsShort} ${p.bestFor} ${p.dimensions} ${p.variants.map((v) => v.name).join(" ")}`
      .toLowerCase()
      .includes(query.toLowerCase().trim()),
  );

  function navigate(path: string) {
    const next = path.startsWith("/") ? path : `/${path}`;
    const current = window.location.pathname + window.location.search;
    if (current === next) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setPanel(null);
      return;
    }
    window.history.pushState(null, "", next);
    setRoute(parsePath());
    setPanel(null);
  }

  function openQuickView(product: Product, variantId?: string) {
    setPanel(null);
    setQuickView({ product, variantId });
  }

  function goShop() {
    setPanel(null);
    navigate("/shop");
  }

  function openProduct(product: Product, variantId?: string) {
    const selected =
      variantId || colorSelections[product.id] || defaultVariantId(product);
    setColorSelections((previous) => ({ ...previous, [product.id]: selected }));
    setPanel(null);
    navigate(`/shop/${product.id}?color=${selected}`);
  }

  function showPanel(next: Panel) {
    setPanel(next);
  }

  const currentNav: RouteName =
    route.name === "product" ||
    route.name === "tiktok-shop" ||
    route.name === "work-lunch-bag" ||
    route.name === "not-found"
      ? "shop"
      : route.name;
  const routeKey = [route.name, route.id, route.slug].filter(Boolean).join(":");

  return (
    <>
      <button
        className="skip-link"
        onClick={() => document.getElementById("main")?.focus()}
      >
        Skip to content
      </button>
      <Header
        current={currentNav}
        onHome={() => {
          setPanel(null);
          navigate("/");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        onNav={navigate}
        onShop={goShop}
        onSearch={() => showPanel("search")}
      />

      <div id="main" className="main-region" tabIndex={-1}>
      <div className="route-view" key={routeKey}>
      {route.name === "product" && routeProduct ? (
        <ProductPage
          key={routeProduct.id}
          products={products}
          product={routeProduct}
          variant={variant}
          onBack={goShop}
          onVariant={(id) => {
            setVariant(id);
            setColorSelections((previous) => ({
              ...previous,
              [routeProduct.id]: id,
            }));
            window.history.replaceState(
              null,
              "",
              `/shop/${routeProduct.id}?color=${id}`,
            );
          }}
          onOpen={openProduct}
          onNav={navigate}
        />
      ) : route.name === "product" ? (
        <main className="not-found">
          <p className="eyebrow">404</p>
          <h1>That piece is not here.</h1>
          <p>The link may be old. The collection is still where it was.</p>
          <button className="button" onClick={goShop}>
            See the collection <ArrowRight size={15} />
          </button>
        </main>
      ) : route.name === "brand-seo" ? (
        <BrandSeoPage onShop={goShop} onNav={navigate} />
      ) : route.name === "lunch-bag" ? (
        <LunchBagSeoPage
          products={products}
          onShop={goShop}
          onNav={navigate}
        />
      ) : route.name === "work-lunch-bag" ? (
        <WorkLunchBagSeoPage
          products={products}
          onShop={goShop}
          onNav={navigate}
        />
      ) : route.name === "tiktok-shop" ? (
        <TikTokShopPage products={products} onNav={navigate} />
      ) : route.name === "not-found" ? (
        <main className="not-found">
          <p className="eyebrow">404</p>
          <h1>That page is not here.</h1>
          <p>The link may be old. The lunch bag is still where it was.</p>
          <a
            className="button"
            href="/shop"
            onClick={(event) => {
              event.preventDefault();
              goShop();
            }}
          >
            Shop the lunch bag <ArrowRight size={15} />
          </a>
        </main>
      ) : route.name === "home" ? (
        <HomePage onShop={goShop} />
      ) : route.name === "story" ? (
        <BrandPage onShop={goShop} />
      ) : route.name === "journal" ? (
        route.slug && getJournalPost(route.slug) ? (
          <JournalPostPage
            post={getJournalPost(route.slug)!}
            onBack={() => navigate("/journal")}
            onOpen={(post) => navigate(`/journal/${post.slug}`)}
          />
        ) : (
          <JournalPage onOpen={(post) => navigate(`/journal/${post.slug}`)} />
        )
      ) : route.name === "shop" ? (
        <ShopPage
          products={products}
          onOpen={openQuickView}
          onNav={navigate}
        />
      ) : route.name === "sizes" ? (
        <SizeGuide products={products} onOpen={openProduct} onNav={navigate} />
      ) : route.name === "help" ? (
        <HelpPage />
      ) : (
        <HomePage onShop={goShop} />
      )}
      </div>
      </div>

      <Footer
        onNav={navigate}
        onShop={goShop}
        onSearch={() => showPanel("search")}
      />

      {quickView && (
        <QuickView
          product={quickView.product}
          products={products}
          initialVariant={quickView.variantId}
          onClose={() => setQuickView(null)}
        />
      )}

      {panel === "search" && (
        <Modal title="Search" onClose={() => setPanel(null)}>
          <div className="search-input">
            <Search size={19} />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Try “lunch”, “yoga”, “one-piece”…"
              aria-label="Search products"
            />
          </div>
          <p className="search-count">
            {searchResults.length}{" "}
            {searchResults.length === 1 ? "result" : "results"} found
          </p>
          <div className="search-results">
            {searchResults.map((product) => (
              <button key={product.id} onClick={() => openQuickView(product, defaultVariantId(product))}>
                <ProductImage product={product} variantId={defaultVariantId(product)} />
                <span>
                  <strong>{product.name} — {product.size}</strong>
                  <small>
                    {money(fromPrice(product))} — {product.fitsShort}
                  </small>
                </span>
                <ArrowRight size={18} />
              </button>
            ))}
            {!searchResults.length && (
              <p>Nothing matched. Try a name, a colour, or “yoga”.</p>
            )}
          </div>
        </Modal>
      )}
    </>
  );
}

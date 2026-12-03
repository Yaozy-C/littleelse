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
import { Footer, Header, type RouteName } from "./components/Layout";
import { api } from "./lib/api";
import { useMotionSystem } from "./lib/motion";
import { applySeo, siteUrl } from "./lib/seo";
import { getJournalPost } from "./journal";
import { brandSeo, lunchBagSeo } from "../shared/seo";

type Panel = "search" | "preview" | null;
type Route = { name: RouteName; id?: string; color?: string; slug?: string };

function parsePath(): Route {
  const raw = window.location.pathname + window.location.search;
  const [pathname, search] = raw.split("?");
  const path = pathname.replace(/\/+$/, "") || "/";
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
  if (path.startsWith("/journal/")) {
    return { name: "journal", slug: path.slice("/journal/".length) };
  }
  if (path === "/journal") return { name: "journal" };
  if (path === "/story") return { name: "story" };
  if (path === "/shop") return { name: "shop" };
  if (path === "/sizes") return { name: "sizes" };
  if (path === "/help") return { name: "help" };
  return { name: "home" };
}

export default function App() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [route, setRoute] = useState<Route>(parsePath);
  const [panel, setPanel] = useState<Panel>(null);
  const [quickView, setQuickView] = useState<{ product: Product; variantId?: string } | null>(null);
  const [variant, setVariant] = useState("ink");
  const [query, setQuery] = useState("");
  const [colorSelections, setColorSelections] = useState<Record<string, string>>({});
  const [apiError, setApiError] = useState("");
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

    const base = {
      canonical: home,
      image: `${site}/images/og.jpg`,
      type: "website",
    };

    if (route.name === "product" && routeProduct) {
      applySeo({
        ...base,
        title:
          routeProduct.category === "lunch-bags"
            ? `${routeProduct.size} Insulated Lunch Bag | Little Else`
            : `${routeProduct.name} | Little Else`,
        description: routeProduct.description,
        canonical: `${site}/shop/${routeProduct.id}`,
      });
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
        title: "Little Else — The little else is the point.",
        description:
          "Little Else is an accessories label for the hours in between: lunch bags, yoga socks and one-pieces.",
        path: "/",
      },
      story: {
        title: "Our story — Little Else",
        description:
          "Why Little Else makes accessories, what we leave out, and the hours in between.",
        path: "/story",
      },
      journal: {
        title: "Field notes — Little Else",
        description:
          "Notes from the Little Else studio on lunch, yoga, one-pieces and the hours in between.",
        path: "/journal",
      },
      shop: {
        title: "Shop Lunch Bags, Yoga Socks & One-Pieces — Little Else",
        description:
          "The Little Else collection: insulated lunch bags, yoga socks and one-pieces. Filter the collection and add directly to your bag.",
        path: "/shop",
      },
      sizes: {
        title: "15L vs 25L Lunch Bag: Size Guide — Little Else",
        description:
          "Compare the 15L and 25L Little Else insulated lunch bag: capacity, dimensions, what fits, PEVA lining and how to choose.",
        path: "/sizes",
      },
      help: {
        title: "Help & policies — Little Else",
        description:
          "Shipping, returns, care, food safety and TikTok Shop payment information for Little Else.",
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

  useEffect(() => {
    api<{ products: Product[] }>("/api/products")
      .then((data) => setProducts(data.products))
      .catch(() =>
        setApiError(
          "The shop is temporarily offline. You can browse, but please try again before ordering.",
        ),
      );
  }, []);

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
    setApiError("");
    setPanel(next);
  }

  const currentNav: RouteName =
    route.name === "product" ? "shop" : route.name;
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

      {apiError && (
        <div className="connection-notice" role="status">
          {apiError}
        </div>
      )}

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
          onOpen={openProduct}
          onNav={navigate}
        />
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
        onPreview={() => showPanel("preview")}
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

      {panel === "preview" && (
        <Modal title="About this preview" onClose={() => setPanel(null)}>
          <div className="info-content">
            <h3>A storefront in the making</h3>
            <p>
              Little Else makes useful objects for the hours in between. The
              lunch bag is real product data; the Yoga Sock and One-Piece are
              placeholder products. Images, names, dimensions, materials and
              prices are demo data.
            </p>
            <h3>What is real</h3>
            <p>
              The design, the copy, the size logic and the shopping flow. Buy
              buttons open the matching product on TikTok Shop; newsletter
              sign-ups are saved in the local project database.
            </p>
            <h3>What is not</h3>
            <p>
              No payment, shipping, email, stock system or final material
              specification is connected. The clothing category does not exist
              yet. Use fictional details while testing.
            </p>
            <h3>Before launch</h3>
            <p>
              Replace concept imagery and sample specifications with real product
              information, add the TikTok Shop links, connect email and stock,
              and publish the final shipping, returns and privacy policies.
            </p>
          </div>
        </Modal>
      )}
    </>
  );
}

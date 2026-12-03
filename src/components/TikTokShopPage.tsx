import { ArrowRight, ExternalLink } from "lucide-react";
import { fromPrice, money, sortProducts, type Product } from "../../shared/catalog";
import { tiktokShopFaqs } from "../../shared/seo";
import {
  tiktokLinkTarget,
  tiktokStoreLink,
  withTikTokTracking,
} from "../../shared/tiktok-shop";
import { BuyLink } from "./BuyLink";
import { FaqList } from "./Faq";
import { ProductImage } from "./ProductImage";
import { SeoLink } from "./SeoLink";
import { TikTokProfileLink } from "./TikTokProfileLink";

type Props = {
  products: Product[];
  onNav: (path: string) => void;
};

export function TikTokShopPage({ products, onNav }: Props) {
  const sizes = sortProducts(products.filter((p) => p.category === "lunch-bags"));
  const store = tiktokStoreLink();
  const campaign = "tiktok-shop-page";

  return (
    <main className="page seo-page">
      <article>
        <section className="seo-hero" aria-labelledby="tiktok-title" data-reveal-group>
          <div className="seo-hero-copy" data-reveal>
            <p className="eyebrow">TikTok Shop · United States</p>
            <h1 id="tiktok-title">Little Else on TikTok Shop.</h1>
            <p>
              The Little Else insulated lunch bag is sold through TikTok Shop in
              the US. Open the official store, choose 15L or 25L, and check out
              inside TikTok — payment, delivery and returns are handled there, not
              on this site.
            </p>
            <div className="seo-price-line">
              <span>From {money(fromPrice(sizes[0]))}</span>
              <span>15L / 25L</span>
              <span>Black / Grey / Navy</span>
            </div>
            <div className="seo-actions">
              {store ? (
                <a
                  className="button"
                  href={withTikTokTracking(store, campaign)}
                  target={tiktokLinkTarget()}
                  rel="noopener"
                >
                  Open the TikTok Shop store <ExternalLink size={14} aria-hidden="true" />
                </a>
              ) : null}
              <SeoLink href="/lunch-bag" onNav={onNav}>
                Read the lunch bag guide <ArrowRight size={14} />
              </SeoLink>
            </div>
            <p className="seo-caption">
              Official store: Little Else. The price, any offer and the delivery
              estimate for your address are shown in TikTok Shop at checkout. New
              videos are on{" "}
              <TikTokProfileLink className="inline-link" campaign="tiktok-shop-page">
                @littleelse.official
              </TikTokProfileLink>
              .
            </p>
          </div>
          <figure className="seo-hero-figure" data-reveal="media" data-reveal-delay="90">
            <img
              className="seo-hero-photo"
              src="/images/real/inuse-grey.webp"
              alt="Little Else insulated lunch bag carried over the shoulder — sold on TikTok Shop in the US"
              loading="eager"
            />
            <figcaption>
              <span>TikTok Shop · US</span>
              <span>15L / 25L</span>
            </figcaption>
          </figure>
        </section>

        <section className="seo-section" aria-labelledby="tiktok-listing" data-reveal>
          <div className="seo-section-head">
            <p className="eyebrow">The listing</p>
            <h2 id="tiktok-listing">The Little Else TikTok Shop lunch bag.</h2>
          </div>
          <div className="seo-prose">
            <p>
              One listing carries both sizes and all three colours. Size and colour
              are chosen inside TikTok Shop, and the listing shows the current
              price, any offer and the delivery estimate for your address. If you
              are looking for a TikTok Shop lunch bag with a PEVA lining and a
              removable strap, this is the Little Else one.
            </p>
          </div>
          <div className="tiktok-products" data-reveal-group>
            {sizes.map((product) => (
              <article className="product-card" key={product.id} data-reveal>
                <div className="product-card-image">
                  <ProductImage product={product} variantId="black" />
                </div>
                <div className="product-card-info">
                  <h3>{product.size} insulated lunch bag</h3>
                  <p className="product-card-meta">
                    {product.capacityL} litres · Black / Grey / Navy
                  </p>
                  <p className="product-card-price">
                    <span>From {money(fromPrice(product))}</span>
                  </p>
                  <div className="tiktok-product-links">
                    <BuyLink
                      product={product}
                      variantId="black"
                      className="product-card-buy"
                      label="Buy on TikTok Shop"
                      campaign={campaign}
                    />
                    <SeoLink href={`/shop/${product.id}`} onNav={onNav}>
                      Details <ArrowRight size={14} />
                    </SeoLink>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="seo-caption">
            The TikTok Shop listing is the source of truth for price, stock and
            delivery. The prices here are a guide.
          </p>
        </section>

        <section className="seo-section" aria-labelledby="tiktok-how" data-reveal>
          <div className="seo-section-head">
            <p className="eyebrow">How it works</p>
            <h2 id="tiktok-how">How to buy the Little Else lunch bag on TikTok Shop.</h2>
          </div>
          <div className="seo-values" data-reveal-group>
            <article data-reveal>
              <span>01</span>
              <h3>Open the store</h3>
              <p>
                Tap the store link on this page. On a phone, it may open the TikTok
                app if it is installed; otherwise it opens in your browser.
              </p>
            </article>
            <article data-reveal>
              <span>02</span>
              <h3>Choose 15L or 25L</h3>
              <p>
                Pick the size and colour in the listing. The 15L is one lunch; the
                25L is a full day or two people.
              </p>
            </article>
            <article data-reveal>
              <span>03</span>
              <h3>Pay inside TikTok</h3>
              <p>
                Checkout, delivery and returns are handled by TikTok Shop. This
                site does not take payment or ship orders.
              </p>
            </article>
          </div>
          <p className="seo-caption">
            Not sure about the size?{" "}
            <SeoLink href="/sizes" onNav={onNav}>
              Compare 15L and 25L
            </SeoLink>
            .
          </p>
        </section>

        <section className="seo-section" aria-labelledby="tiktok-compare" data-reveal>
          <div className="seo-section-head">
            <p className="eyebrow">Here and there</p>
            <h2 id="tiktok-compare">
              What happens here, and what happens on TikTok Shop.
            </h2>
          </div>
          <div className="seo-materials">
            <div>
              <span>This site</span>
              <p>
                The lookbook: sizes, materials, care and the lunch bag guide. No
                cart and no checkout.
              </p>
            </div>
            <div>
              <span>TikTok Shop</span>
              <p>
                The live listing: current price, size and colour, payment,
                delivery and returns.
              </p>
            </div>
            <div>
              <span>Sizing</span>
              <p>
                Choose with the size guide, then select the same size in the
                listing. Stock is shown in TikTok Shop.
              </p>
            </div>
            <div>
              <span>Orders</span>
              <p>
                Order changes, delivery questions and returns go through TikTok
                Shop. Write to us if you cannot find the right link.
              </p>
            </div>
          </div>
          <p className="seo-caption">
            Prices on this site are a guide and can change. The price at TikTok
            Shop checkout is the one that applies.{" "}
            <SeoLink href="/help" onNav={onNav}>
              Read the help notes
            </SeoLink>
            .
          </p>
        </section>

        <section className="seo-section seo-section-last" aria-labelledby="tiktok-find" data-reveal>
          <div className="seo-section-head">
            <p className="eyebrow">Find us</p>
            <h2 id="tiktok-find">How to find Little Else in the TikTok Shop app.</h2>
          </div>
          <div className="seo-prose">
            <p>
              Open TikTok Shop and search “Little Else”. The store is Little Else;
              the lunch bag listing is the insulated lunch bag with an adjustable
              strap and pockets. Both sizes and all three colours sit in the same
              listing.
            </p>
            <p>
              If you found this page while searching for a TikTok Shop lunch bag,
              the listing below is the one. If you came from a TikTok video or a
              creator's link, this is the official store to use. The link goes
              straight to the listing, and checkout is still inside TikTok.
            </p>
          </div>
          <div className="seo-actions" data-reveal>
            <BuyLink
              product={sizes[0]}
              variantId="black"
              className="button"
              label="Open the lunch bag listing"
              campaign={campaign}
            />
            <SeoLink href="/lunch-bag" onNav={onNav}>
              Lunch bag guide <ArrowRight size={14} />
            </SeoLink>
            <TikTokProfileLink className="text-link" campaign="tiktok-shop-page">
              Follow on TikTok <ExternalLink size={13} aria-hidden="true" />
            </TikTokProfileLink>
          </div>
        </section>

        <section className="seo-faq" aria-labelledby="tiktok-faq-title" data-reveal>
          <div className="seo-section-head">
            <p className="eyebrow">Questions</p>
            <h2 id="tiktok-faq-title">TikTok Shop, answered.</h2>
          </div>
          <FaqList
            items={tiktokShopFaqs.map((item) => ({ ...item, topic: "TikTok Shop" }))}
          />
        </section>

        <section className="seo-cta" data-reveal-group>
          <p className="eyebrow" data-reveal>TikTok Shop</p>
          <h2 data-reveal>One listing. Two sizes.</h2>
          <div className="seo-actions" data-reveal>
            {store ? (
              <a
                className="button"
                href={withTikTokTracking(store, campaign)}
                target={tiktokLinkTarget()}
                rel="noopener"
              >
                Open the TikTok Shop store <ExternalLink size={14} aria-hidden="true" />
              </a>
            ) : null}
            <SeoLink href="/lunch-bag" onNav={onNav}>
              Read the lunch bag guide
            </SeoLink>
          </div>
        </section>
      </article>
    </main>
  );
}

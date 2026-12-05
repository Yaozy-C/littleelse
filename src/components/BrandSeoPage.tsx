import { ArrowRight } from "lucide-react";
import { brandFaqs } from "../../shared/seo";
import { BrandSeal } from "./Graphics";
import { SeoLink } from "./SeoLink";
import { FaqList } from "./Faq";
import { TikTokProfileLink } from "./TikTokProfileLink";

export function BrandSeoPage({
  onShop,
  onNav,
}: {
  onShop: () => void;
  onNav: (path: string) => void;
}) {
  return (
    <main className="page seo-page">
      <article>
        <section className="seo-hero" aria-labelledby="brand-seo-title" data-reveal-group>
          <div className="seo-hero-copy" data-reveal>
            <p className="eyebrow">About Little Else</p>
            <h1 id="brand-seo-title">
              Little Else is an accessories label for the hours in between.
            </h1>
            <p>
              Little Else makes objects for the part of the day that belongs to
              you. The insulated lunch bag comes in 15L and 25L, with a
              leak-proof PEVA lining and three colours.
            </p>
            <div className="seo-actions">
              <SeoLink href="/shop" onNav={() => onShop()} className="button">
                Shop the insulated lunch bag <ArrowRight size={15} />
              </SeoLink>
              <SeoLink href="/lunch-bag" onNav={onNav}>
                Read the insulated lunch bag guide <ArrowRight size={14} />
              </SeoLink>
            </div>
          </div>
          <figure className="seo-hero-figure" data-reveal="media" data-reveal-delay="90">
            <img
              className="seo-hero-photo"
              src="/images/real/inuse-grey.webp"
              alt="A Little Else insulated lunch bag carried over the shoulder"
              loading="eager"
            />
            <figcaption>
              <span>The lunch bag, 2025</span>
              <span>Two sizes · Three colours</span>
            </figcaption>
          </figure>
        </section>

        <section className="seo-section" aria-labelledby="what-is-little-else" data-reveal>
          <div className="seo-section-head">
            <p className="eyebrow">The brand</p>
            <h2 id="what-is-little-else">Little Else is not a lunch bag company.</h2>
          </div>
          <div className="seo-prose">
            <p>
              Little Else is an independent accessories label built around a
              simple observation: the things we choose for no practical reason
              are often the things that make a day feel like ours.
            </p>
            <p>
              The name is the idea. The main thing gets you through the day; the
              little else makes it yours. A colour, a shape, a bag you pick up
              without thinking. That is the part we design for.
            </p>
            <p>
              Follow{" "}
              <TikTokProfileLink className="inline-link" campaign="brand-seo">
                @littleelse.official
              </TikTokProfileLink>{" "}
              on TikTok for new objects and the hours in between.
            </p>
          </div>
        </section>

        <figure className="seo-image-band" data-reveal="media">
          <img
            src="/brand/mailer.svg"
            alt="Blue Little Else mailer box with a white product label"
            loading="lazy"
          />
          <figcaption>
            <span>Little Else packaging</span>
            <span>Mailer / hangtag / woven label</span>
          </figcaption>
        </figure>

        <section className="seo-section" aria-labelledby="why-the-lunch-bag" data-reveal>
          <div className="seo-section-head">
            <p className="eyebrow">The lunch bag</p>
            <h2 id="why-the-lunch-bag">Why an insulated lunch bag.</h2>
          </div>
          <div className="seo-prose">
            <p>
              Lunch is one of the few hours of the day that is not already spoken
              for. It is not the main event. It is yours. A lunch bag is ordinary,
              useful and easy to overlook — exactly the kind of object we wanted
              to design.
            </p>
            <p>
              The result is one shape in two sizes: 15L and 25L, in Black, Grey
              and Navy. Oxford fabric outside, a leak-proof PEVA lining inside, a
              removable shoulder strap and pockets for a bottle, cutlery and a
              phone. Nothing you do not need.
            </p>
            <p>
              <button className="text-link" onClick={() => onNav("/lunch-bag")}>
                See sizes, materials and the full lunch bag guide{" "}
                <ArrowRight size={14} />
              </button>
            </p>
          </div>
        </section>

        <section className="seo-section" aria-labelledby="how-we-make">
          <div className="seo-section-head" data-reveal>
            <p className="eyebrow">The standard</p>
            <h2 id="how-we-make">Quiet objects, made to be used.</h2>
          </div>
          <div className="seo-values" data-reveal-group>
            <article data-reveal>
              <span>01</span>
              <h3>Preference over necessity</h3>
              <p>The little else is the part you choose, not the part you are given.</p>
            </article>
            <article data-reveal>
              <span>02</span>
              <h3>The everyday, not the occasion</h3>
              <p>For the commute, the lunch, the walk home. The hours that are actually yours.</p>
            </article>
            <article data-reveal>
              <span>03</span>
              <h3>Quiet, with a little defiance</h3>
              <p>No logos shouting. A little colour, a little shape, a small refusal of the obvious.</p>
            </article>
          </div>
        </section>

        <section className="seo-section" aria-labelledby="where-to-buy">
          <div className="seo-section-head">
            <p className="eyebrow">Where to buy</p>
            <h2 id="where-to-buy">Where to buy Little Else.</h2>
          </div>
          <div className="seo-prose">
            <p>
              The lunch bag is sold on TikTok Shop in the US; this site is the
              lookbook, with sizes, materials and care.
            </p>
            <p>
              <SeoLink href="/tiktok-shop" onNav={onNav}>
                See how TikTok Shop works
              </SeoLink>
              , or read the{" "}
              <SeoLink href="/lunch-bag" onNav={onNav}>
                insulated lunch bag guide
              </SeoLink>
              .
            </p>
          </div>
        </section>

        <section className="seo-section seo-section-last" aria-labelledby="brand-links">
          <div className="seo-section-head" data-reveal>
            <p className="eyebrow">Explore</p>
            <h2 id="brand-links">The brand, the bag, the notes.</h2>
          </div>
          <div className="seo-link-grid" data-reveal-group>
            <button data-reveal onClick={onShop}>
              <span>Shop</span>
              <strong>The lunch bag</strong>
              <ArrowRight size={16} />
            </button>
            <button data-reveal onClick={() => onNav("/story")}>
              <span>Our story</span>
              <strong>Why we started</strong>
              <ArrowRight size={16} />
            </button>
            <button data-reveal onClick={() => onNav("/journal")}>
              <span>Journal</span>
              <strong>Field notes</strong>
              <ArrowRight size={16} />
            </button>
          </div>
        </section>

        <section className="seo-faq" aria-labelledby="brand-faq-title" data-reveal>
          <div className="seo-section-head">
            <p className="eyebrow">Questions</p>
            <h2 id="brand-faq-title">Little Else, answered.</h2>
          </div>
          <FaqList items={brandFaqs.map((item) => ({ ...item, topic: "Brand" }))} />
        </section>

        <section className="seo-cta" data-reveal-group>
          <p className="eyebrow" data-reveal>Start here</p>
          <h2 data-reveal>Made for lunch.</h2>
          <div className="seo-actions" data-reveal>
            <button className="button" onClick={onShop}>
              Shop the collection <ArrowRight size={15} />
            </button>
            <BrandSeal className="seo-cta-seal" />
          </div>
        </section>
      </article>
    </main>
  );
}

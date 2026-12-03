import { ArrowRight } from "lucide-react";
import { brandManifesto, leftOutTags } from "../content";
import { BrandSeal } from "./Graphics";

type Props = {
  onShop: () => void;
};

export function BrandPage({ onShop }: Props) {
  return (
    <main className="page story-page">
      <header className="story-masthead" data-reveal-group>
        <div className="story-masthead-top" data-reveal>
          <p className="eyebrow">Our story</p>
          <p className="story-masthead-meta">Little Else — 2026</p>
        </div>
        <div className="story-masthead-grid">
          <h1 data-reveal>
            The little <em>else</em>
            <br />
            is the point.
          </h1>
          <div className="story-masthead-aside" data-reveal>
            <p className="story-masthead-lede">
              Accessories for the hours in between. Lunch bags, yoga socks,
              one-pieces — a small wardrobe for the parts of the day that are
              yours.
            </p>
            <BrandSeal className="story-masthead-seal" />
          </div>
        </div>
      </header>

      <section className="story-manifesto" aria-labelledby="story-idea-title" data-reveal-group>
        <figure className="story-manifesto-media" data-reveal="media">
          <img
            src="/images/campaign/story-woman.jpg"
            alt="A woman crossing a city street in a slip dress and long coat"
            loading="eager"
          />
          <figcaption>The little else — campaign</figcaption>
        </figure>
        <div className="story-manifesto-copy" data-reveal>
          <p className="eyebrow">The idea</p>
          <h2 id="story-idea-title">“{brandManifesto.line}”</h2>
          <p>Objects for the hours that are not already spoken for.</p>
        </div>
      </section>

      <section className="story-principles" aria-label="What we believe" data-reveal-group>
        <article data-reveal>
          <span>01</span>
          <h3>The hour is the point.</h3>
          <p>Not the logo. Not the season. The part of the day that is yours.</p>
        </article>
        <article data-reveal>
          <span>02</span>
          <h3>A few things, made well.</h3>
          <p>Lunch, yoga, one-pieces. Objects that earn their place.</p>
        </article>
        <article data-reveal>
          <span>03</span>
          <h3>No excess.</h3>
          <p>What is left is the object, the colour, and the hour.</p>
        </article>
      </section>

      <figure className="story-still" data-reveal="media">
        <img
          src="/images/campaign/story-still.jpg"
          alt="A sandwich in a metal lunch tin on a marble table"
          loading="lazy"
        />
        <figcaption>
          <span>A lunch, somewhere</span>
          <span>The little else, 2026</span>
        </figcaption>
      </figure>

      <section className="studio-note" aria-labelledby="founder-title" data-reveal>
        <p className="eyebrow">A note from the studio</p>
        <h2 id="founder-title">
          “The best accessory is the one that feels like you already owned it.”
        </h2>
        <div className="founder-sign">
          <span>Little Else</span>
          <span>2026</span>
        </div>
      </section>

      <section className="packaging-section" aria-labelledby="packaging-title">
        <header className="section-head" data-reveal>
          <p className="eyebrow">The packaging</p>
          <div className="section-head-main">
            <h2 id="packaging-title">In the box.</h2>
          </div>
        </header>
        <div className="packaging-grid" data-reveal-group>
          <figure data-reveal="media">
            <img
              src="/brand/mailer.svg"
              alt="Blue Little Else mailer box with a white label"
              loading="lazy"
            />
            <figcaption>Mailer / blue</figcaption>
          </figure>
          <figure data-reveal="media">
            <img
              src="/brand/hangtag.svg"
              alt="Little Else hangtag with seal and blue string"
              loading="lazy"
            />
            <figcaption>Hangtag / 2026</figcaption>
          </figure>
          <figure data-reveal="media">
            <img
              src="/brand/label.svg"
              alt="Little Else woven label with wordmark and seal"
              loading="lazy"
            />
            <figcaption>Woven label</figcaption>
          </figure>
        </div>
      </section>

      <section className="brand-code" aria-labelledby="story-left-out" data-reveal-group>
        <p className="eyebrow" id="story-left-out" data-reveal>
          What we leave out
        </p>
        <ul className="tag-list" data-reveal>
          {leftOutTags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <BrandSeal className="brand-code-seal" />
      </section>

      <section className="brand-cta" aria-labelledby="story-cta-title" data-reveal-group>
        <p className="eyebrow" data-reveal>Start here</p>
        <h2 id="story-cta-title" data-reveal>The collection is growing.</h2>
        <button className="text-link brand-cta-link" data-reveal onClick={onShop}>
          See the collection <ArrowRight size={15} />
        </button>
      </section>
    </main>
  );
}

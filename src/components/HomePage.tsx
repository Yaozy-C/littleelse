import { ArrowRight } from "lucide-react";
import { leftOutTags } from "../content";
import { BrandSeal, Wordmark } from "./Graphics";

type Props = {
  onShop: () => void;
};

const categories = [
  {
    name: "Lunch",
    note: "The lunch bag",
    image: "/images/campaign/table.jpg",
    alt: "Coffee, oranges and a book on a quiet table",
  },
  {
    name: "Yoga",
    note: "Movement & layers",
    image: "/images/campaign/yoga.jpg",
    alt: "A woman in a black one-piece in a movement pose against a grey studio",
  },
  {
    name: "One-pieces",
    note: "Jumpsuits",
    image: "/images/campaign/one-piece.jpg",
    alt: "A woman in a white one-piece outside a modern building at night",
  },
];

export function HomePage({ onShop }: Props) {
  return (
    <main className="page home-page">
      <section className="brand-hero" aria-labelledby="home-title">
        <div className="brand-hero-panel">
          <div className="brand-hero-top">
            <p className="eyebrow light">Little Else — Accessories</p>
            <BrandSeal className="brand-hero-seal" />
          </div>

          <Wordmark className="brand-hero-wordmark" />

          <div className="brand-hero-bottom">
            <div>
              <h1 id="home-title" className="brand-hero-title">
                Accessories for the hours in between.
              </h1>
              <a
                className="brand-hero-link"
                href="/shop"
                onClick={(event) => {
                  event.preventDefault();
                  onShop();
                }}
              >
                Shop the collection <ArrowRight size={15} />
              </a>
            </div>
            <p className="brand-hero-tagline">The little else is the point.</p>
          </div>
        </div>

        <figure className="brand-hero-campaign">
          <img
            src="/images/campaign/woman.jpg"
            alt="A woman walking along a country road with a bouquet of flowers"
            loading="eager"
          />
          <figcaption>The little else — campaign</figcaption>
        </figure>
      </section>

      <section className="home-categories" aria-labelledby="home-categories-title">
        <header className="home-categories-head" data-reveal>
          <h2 className="sr-only">The collection</h2>
          <p className="eyebrow" id="home-categories-title">
            The collection
          </p>
          <p className="home-categories-note">
            Lunch now · Yoga and one-pieces in development
          </p>
        </header>

        <div className="category-grid" data-reveal-group>
          {categories.map((category) => (
            <button
              key={category.name}
              className="category-card"
              data-reveal
              onClick={onShop}
              aria-label={`Explore ${category.name}`}
            >
              <span className="category-image">
                <img src={category.image} alt={category.alt} loading="lazy" />
              </span>
              <span className="category-meta">
                <span>
                  <span className="category-name">{category.name}</span>
                  <span className="category-note">{category.note}</span>
                </span>
                <ArrowRight className="category-arrow" size={20} />
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="brand-code" aria-labelledby="home-left-out" data-reveal-group>
        <p className="eyebrow" id="home-left-out" data-reveal>
          What we leave out
        </p>
        <ul className="tag-list" data-reveal>
          {leftOutTags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <BrandSeal className="brand-code-seal" />
      </section>
    </main>
  );
}

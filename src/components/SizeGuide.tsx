import { ArrowRight } from "lucide-react";
import { fromPrice, money, sortProducts, type Product } from "../../shared/catalog";
import { faqs, packing, scenarios } from "../content";
import { FaqList } from "./Faq";
import { SizeTable } from "./SizeTable";

function MeasureDiagram() {
  return (
    <svg
      className="measure-diagram"
      viewBox="0 0 440 330"
      role="img"
      aria-label="Diagram of the lunch bag dimensions: width, height and depth"
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
        <path d="M160 74V54a24 24 0 0 1 48 0v20" />
        <path d="M208 74V54a24 24 0 0 1 48 0v20" />
        <rect x="96" y="74" width="224" height="190" rx="24" />
        <path d="M96 124h224M96 174h224M96 224h224" opacity="0.28" />
        <path d="M132 74v190M188 74v190M244 74v190M300 74v190" opacity="0.28" />
        <path d="M118 300v-32M104 288l14-20 14 20" />
        <path d="M70 74v190M58 74h24M58 264h24" />
        <path d="M298 300h-56M298 288h-56" opacity="0.5" />
        <path d="M242 300l14-6v12l-14-6Z" opacity="0.5" />
      </g>
      <g fill="none" stroke="currentColor" strokeWidth="1" opacity="0.35">
        <path d="M330 120h74M330 200h74" />
        <path d="M404 120l-10-6v12l10-6ZM404 200l-10-6v12l10-6Z" />
      </g>
      <g fill="currentColor" fontFamily="Switzer, sans-serif" fontSize="12">
        <text x="330" y="156">width</text>
        <text x="330" y="174">30 cm</text>
        <text x="86" y="66" textAnchor="end">height 23 cm</text>
        <text x="150" y="322">depth 22 cm</text>
      </g>
    </svg>
  );
}

export function SizeGuide({
  products,
  onOpen,
  onNav,
}: {
  products: Product[];
  onOpen: (product: Product) => void;
  onNav: (path: string) => void;
}) {
  const lunchProducts = products.filter((p) => p.category === "lunch-bags");
  const sizes = sortProducts(lunchProducts);
  return (
    <main className="page">
      <section className="page-hero" data-reveal-group>
        <p className="eyebrow" data-reveal>Size guide</p>
        <h1 data-reveal>Find your size.</h1>
        <p className="page-hero-lede" data-reveal>
          Two sizes, one shape. Measured in lunches rather than litres, because that
          is how you actually decide. Start with the 15L unless the day says
          otherwise.
        </p>
      </section>

      <section className="section" aria-labelledby="range-title" data-reveal>
        <header className="section-head">
          <p className="eyebrow">The range</p>
          <div className="section-head-main">
            <h2 id="range-title">The whole range.</h2>
            <p>Same shell, same zip, same strap. Only the appetite changes.</p>
          </div>
        </header>
        <SizeTable products={lunchProducts} onOpen={onOpen} />
      </section>

      <section className="size-notes" aria-labelledby="notes-title">
        <header className="section-head" data-reveal>
          <p className="eyebrow">The pack test</p>
          <div className="section-head-main">
            <h2 id="notes-title">What actually goes in.</h2>
            <p>
              Sized around a real lunch, not a spec sheet. Here is what each one
              is built to hold with the zip closed.
            </p>
          </div>
        </header>
        <div className="size-note-grid" data-reveal-group>
          {sizes.map((product) => (
            <article key={product.id} data-reveal>
              <div className="size-note-top">
                <span>The Lunch Bag</span>
                <strong>{product.size}</strong>
              </div>
              <h3>{product.size}</h3>
              <p className="size-note-fits">{product.fitsShort}</p>
              <ul className="plain-list">
                {packing[product.sizeKey].map((item) => (
                  <li key={item.label}>{item.label}</li>
                ))}
              </ul>
              <p className="size-note-best">
                <span>Best for</span> {product.bestFor}
              </p>
              <div className="size-note-foot">
                <span>From {money(fromPrice(product))}</span>
                <button className="text-link" onClick={() => onOpen(product)}>
                  View {product.size}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="measure-section" aria-labelledby="measure-title" data-reveal-group>
        <div className="measure-copy" data-reveal>
          <p className="eyebrow">The numbers</p>
          <h2 id="measure-title">How to measure.</h2>
          <p>
            Dimensions are external, width × depth × height, measured with the bag
            closed and the handles down. Allow a couple of centimetres if you are
            checking against a shelf or a work bag.
          </p>
          <ol className="measure-steps">
            <li>Check the width against the bag you carry now.</li>
            <li>Check the height against your lunchbox.</li>
            <li>If it is tight, size up. A half-empty bag packs badly.</li>
          </ol>
          <p className="measure-note">
            Sample dimensions for this preview. Final measurements will be
            confirmed with production.
          </p>
        </div>
        <div className="measure-visual" data-reveal data-reveal-delay="90">
          <MeasureDiagram />
        </div>
      </section>

      <section className="scenarios-section" aria-labelledby="scenarios-title">
        <header className="section-head" data-reveal>
          <p className="eyebrow">In use</p>
          <div className="section-head-main">
            <h2 id="scenarios-title">Choose the day.</h2>
          </div>
        </header>
        <div className="scenario-grid" data-reveal-group>
          {scenarios.map((scenario) => (
            <article className="scenario-card" key={scenario.title} data-reveal>
              <span className="scenario-size">{scenario.size}</span>
              <h3>{scenario.title}</h3>
              <p>{scenario.copy}</p>
              <button
                className="text-link"
                onClick={() => {
                  const product = sizes.find((p) => p.sizeKey === scenario.sizeKey);
                  if (product) onOpen(product);
                }}
              >
                View {scenario.size}
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="faq-section" aria-labelledby="sizes-faq-title" data-reveal>
        <div className="faq-intro">
          <p className="eyebrow">Still deciding</p>
          <h2 id="sizes-faq-title">Sizing, answered.</h2>
          <p>The two questions we are asked most, answered without the runaround.</p>
          <button className="text-link" onClick={() => onNav("/help")}>
            All help &amp; policies <ArrowRight size={15} />
          </button>
        </div>
        <FaqList items={faqs.filter((faq) => faq.topic === "Sizing")} />
      </section>
    </main>
  );
}

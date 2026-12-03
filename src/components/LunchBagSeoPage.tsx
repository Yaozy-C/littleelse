import { ArrowRight } from "lucide-react";
import { fromPrice, money, sortProducts, type Product } from "../../shared/catalog";
import { lunchBagFaqs } from "../../shared/seo";
import { FaqList } from "./Faq";
import { ProductImage } from "./ProductImage";

type Props = {
  products: Product[];
  onShop: () => void;
  onOpen: (product: Product, variantId?: string) => void;
  onNav: (path: string) => void;
};

export function LunchBagSeoPage({ products, onShop, onOpen, onNav }: Props) {
  const sizes = sortProducts(products.filter((p) => p.category === "lunch-bags"));
  const hero = sizes.find((p) => p.sizeKey === "15l") || sizes[0];

  return (
    <main className="page seo-page">
      <article>
        <section className="seo-hero seo-product-hero" aria-labelledby="lunch-seo-title" data-reveal-group>
          <div className="seo-hero-copy" data-reveal>
            <p className="eyebrow">Insulated lunch bag</p>
            <h1 id="lunch-seo-title">
              The Little Else insulated lunch bag, in 15L and 25L.
            </h1>
            <p>
              Two capacities, three colours. A leak-proof PEVA lining, a
              removable shoulder strap and pockets for the bottle, the cutlery and
              the phone — made for a lunchbox, not an expedition.
            </p>
            <div className="seo-price-line">
              <span>From {money(fromPrice(sizes[0]))}</span>
              <span>15L / 25L</span>
              <span>Black / Grey / Navy</span>
            </div>
            <div className="seo-actions">
              <button className="button" onClick={onShop}>
                Choose your size <ArrowRight size={15} />
              </button>
              <button className="text-link" onClick={() => onNav("/sizes")}>
                Compare 15L and 25L <ArrowRight size={14} />
              </button>
            </div>
          </div>
          <figure className="seo-hero-figure seo-product-figure" data-reveal="media" data-reveal-delay="90">
            <ProductImage product={hero} variantId="black" eager />
            <figcaption>
              <span>The Lunch Bag — 15L / Black</span>
              <span>PEVA lined</span>
            </figcaption>
          </figure>
        </section>

        <section className="seo-section" aria-labelledby="lunch-sizes" data-reveal>
          <div className="seo-section-head">
            <p className="eyebrow">Sizes</p>
            <h2 id="lunch-sizes">Which insulated lunch bag size do you need?</h2>
          </div>
          <div className="seo-table-wrap">
            <table className="seo-size-table">
              <caption className="sr-only">
                Little Else insulated lunch bag sizes, capacities and prices
              </caption>
              <thead>
                <tr>
                  <th scope="col">Size</th>
                  <th scope="col">Capacity</th>
                  <th scope="col">Dimensions</th>
                  <th scope="col">Best for</th>
                  <th scope="col">Price</th>
                </tr>
              </thead>
              <tbody>
                {sizes.map((product) => (
                  <tr key={product.id}>
                    <th scope="row">
                      <button onClick={() => onOpen(product, "black")}>
                        {product.size}
                      </button>
                    </th>
                    <td data-label="Capacity">{product.capacityL} litres</td>
                    <td data-label="Dimensions">{product.dimensions}</td>
                    <td data-label="Best for">{product.fitsShort}</td>
                    <td data-label="Price">From {money(fromPrice(product))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="seo-caption">
            Start with the 15L for a lunchbox, a drink and a snack. The 25L is for
            double shifts, picnics and packing for two; it still fits on a
            passenger seat and under a desk.
          </p>
        </section>

        <section className="seo-section" aria-labelledby="lunch-design">
          <div className="seo-section-head" data-reveal>
            <p className="eyebrow">Design</p>
            <h2 id="lunch-design">Insulated, without the equipment language.</h2>
          </div>
          <div className="seo-prose" data-reveal>
            <p>
              Oxford fabric outside, a leak-proof PEVA lining inside, and a wide
              zip that opens flat so the bag can be packed and wiped out properly.
              The base is structured, so it stands up on a counter instead of
              collapsing into itself.
            </p>
            <p>
              A removable shoulder strap goes over a coat, across the body or on a
              hook by the door. A front zip pocket takes cutlery, a napkin or a
              phone; a side mesh pocket is sized for a bottle, and a mesh pocket in
              the lid holds the smaller things.
            </p>
            <p>
              Three colours, no cooler logos, no expedition features. It is a bag
              for lunch, not a piece of equipment.
            </p>
          </div>
          <div className="seo-detail-grid" data-reveal-group>
            <figure data-reveal="media">
              <img
                src="/images/real/open-grey.webp"
                alt="Open Little Else insulated lunch bag with a PEVA lining and a packed lunch"
                loading="eager"
              />
              <figcaption>PEVA lining</figcaption>
            </figure>
            <figure data-reveal="media">
              <img
                src="/images/real/pocket-grey.webp"
                alt="Front zip pocket and side mesh pocket on the Little Else insulated lunch bag"
                loading="eager"
              />
              <figcaption>Front pocket</figcaption>
            </figure>
            <figure data-reveal="media">
              <img
                src="/images/real/packed-grey.webp"
                alt="The Little Else 25L insulated lunch bag packed with containers, a drink and fruit"
                loading="eager"
              />
              <figcaption>Packed for the day</figcaption>
            </figure>
            <figure data-reveal="media">
              <img
                src="/images/real/inuse-grey.webp"
                alt="The Little Else insulated lunch bag carried over the shoulder"
                loading="eager"
              />
              <figcaption>Shoulder strap</figcaption>
            </figure>
          </div>
        </section>

        <section className="seo-section" aria-labelledby="lunch-peva" data-reveal>
          <div className="seo-section-head">
            <p className="eyebrow">Lining</p>
            <h2 id="lunch-peva">Why a PEVA lining?</h2>
          </div>
          <div className="seo-prose">
            <p>
              PEVA is a soft, leak-proof lining used in insulated lunch bags and
              cooler bags. It is water-resistant and odourless, so a spill or a
              leaky yoghurt stays on the surface instead of soaking into the shell.
              Wipe it with a damp cloth and mild soap, and air the bag dry.
            </p>
            <p>
              The zip is not a sealed cooler lid. Keep the bag upright, and carry
              loose liquids in a separate bottle.
            </p>
          </div>
          <p className="seo-caption">
            Read the full{" "}
            <button className="text-link" onClick={() => onNav("/help")}>
              care and food-safety notes
            </button>
            .
          </p>
        </section>

        <section className="seo-section" aria-labelledby="lunch-materials" data-reveal>
          <div className="seo-section-head">
            <p className="eyebrow">Materials &amp; care</p>
            <h2 id="lunch-materials">What the insulated lunch bag is made of.</h2>
          </div>
          <div className="seo-materials">
            <div>
              <span>Outer</span>
              <p>Oxford fabric. Sample specification.</p>
            </div>
            <div>
              <span>Lining</span>
              <p>Leak-proof PEVA lining, wipe clean. Final composition to be confirmed.</p>
            </div>
            <div>
              <span>Strap &amp; pockets</span>
              <p>
                Removable shoulder strap, front zip pocket, side mesh pocket, lid
                mesh pocket. Sample hardware.
              </p>
            </div>
            <div>
              <span>Care</span>
              <p>Hand wash, air dry open. Do not machine wash or tumble dry.</p>
            </div>
          </div>
          <p className="seo-caption">
            The insulated body slows the change in temperature; this is not a hard
            cooler. Use an ice pack or heat pack for a long day.
          </p>
        </section>

        <section className="seo-section" aria-labelledby="lunch-fit">
          <div className="seo-section-head" data-reveal>
            <p className="eyebrow">What fits</p>
            <h2 id="lunch-fit">A lunch, not a packing puzzle.</h2>
          </div>
          <div className="seo-fit-grid" data-reveal-group>
            {sizes.map((product) => (
              <article key={product.id} data-reveal>
                <span>
                  {product.capacityL} litres · PEVA lined
                </span>
                <h3>{product.fitsShort}</h3>
                <ul>
                  {product.fits.slice(0, 3).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <button className="text-link" onClick={() => onOpen(product, "black")}>
                  View {product.size} <ArrowRight size={14} />
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="seo-faq" aria-labelledby="lunch-faq-title" data-reveal>
          <div className="seo-section-head">
            <p className="eyebrow">Questions</p>
            <h2 id="lunch-faq-title">The insulated lunch bag, answered.</h2>
          </div>
          <FaqList
            items={lunchBagFaqs.map((item) => ({ ...item, topic: "Lunch bag" }))}
          />
        </section>

        <section className="seo-cta" data-reveal-group>
          <p className="eyebrow" data-reveal>Choose a size</p>
          <h2 data-reveal>Two sizes. Three colours.</h2>
          <div className="seo-actions" data-reveal>
            <button className="button" onClick={onShop}>
              Shop the insulated lunch bag <ArrowRight size={15} />
            </button>
            <button className="text-link" onClick={() => onNav("/little-else")}>
              About Little Else
            </button>
          </div>
        </section>
      </article>
    </main>
  );
}

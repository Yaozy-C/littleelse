import { ArrowRight } from "lucide-react";
import { fromPrice, money, sortProducts, type Product } from "../../shared/catalog";
import { lunchBagFaqs } from "../../shared/seo";
import { FaqList } from "./Faq";
import { ProductImage } from "./ProductImage";
import { SeoLink } from "./SeoLink";
import { TikTokProfileLink } from "./TikTokProfileLink";

type Props = {
  products: Product[];
  onShop: () => void;
  onNav: (path: string) => void;
};

export function LunchBagSeoPage({ products, onShop, onNav }: Props) {
  const sizes = sortProducts(products.filter((p) => p.category === "lunch-bags"));
  const hero = sizes.find((p) => p.sizeKey === "15l") || sizes[0];

  return (
    <main className="page seo-page">
      <article>
        <section className="seo-hero seo-product-hero" aria-labelledby="lunch-seo-title" data-reveal-group>
          <div className="seo-hero-copy" data-reveal>
            <p className="eyebrow">Insulated lunch bag</p>
            <h1 id="lunch-seo-title">
              The insulated lunch bag, in 15L and 25L.
            </h1>
            <p>
              Two capacities, three colours. A leak-proof PEVA lining and an
              insulated body that slow the temperature change on the commute, a
              wipe-clean inside for the days lunch escapes, and a structured base
              so the bag stands up while you pack it.
            </p>
            <div className="seo-price-line">
              <span>From {money(fromPrice(sizes[0]))}</span>
              <span>15L / 25L</span>
              <span>Black / Grey / Navy</span>
            </div>
            <div className="seo-actions">
              <SeoLink href="/shop" onNav={onShop} className="button">
                Choose your size <ArrowRight size={15} />
              </SeoLink>
              <SeoLink href="/sizes" onNav={onNav}>
                Compare 15L and 25L <ArrowRight size={14} />
              </SeoLink>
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

        <section className="seo-section" aria-labelledby="lunch-insulation" data-reveal>
          <div className="seo-section-head">
            <p className="eyebrow">Insulation</p>
            <h2 id="lunch-insulation">
              How an insulated lunch bag keeps food cold — or warm.
            </h2>
          </div>
          <div className="seo-prose">
            <p>
              An insulated lunch bag is not a fridge. It slows the change in
              temperature, so a lunch packed cold is still cold at the desk, and a
              lunch packed warm still feels warm when you open it. The Little Else
              bag does that with an Oxford fabric shell, a leak-proof PEVA lining
              and an insulated body between the two.
            </p>
            <p>
              We don’t publish a fixed hour count, because the honest number
              depends on the food’s starting temperature, how full the bag is, the
              room you leave it in and whether there is an ice pack inside. For a
              normal commute and a morning at a desk, it does the job it was
              designed for. For a long day, treat the ice pack or heat pack as part
              of the lunch.
            </p>
          </div>
          <div className="seo-materials">
            <div>
              <span>Cold</span>
              <p>Chill the food first, then add an ice pack. A cold bag stays cold longer.</p>
            </div>
            <div>
              <span>Warm</span>
              <p>Pack hot food hot, add a heat pack, and eat within two hours.</p>
            </div>
            <div>
              <span>Where</span>
              <p>Keep the bag out of direct sun and the car boot. Shade matters as much as the lining.</p>
            </div>
            <div>
              <span>Full</span>
              <p>A full bag holds its temperature better than a half-empty one.</p>
            </div>
          </div>
          <p className="seo-caption">
            It is a soft lunch bag, not a hard cooler, and the zip is not a sealed
            cooler lid. Read the{" "}
            <SeoLink href="/help" onNav={onNav}>
              food and insulation notes
            </SeoLink>
            .
          </p>
        </section>

        <section className="seo-section" aria-labelledby="lunch-sizes" data-reveal>
          <div className="seo-section-head">
            <p className="eyebrow">Capacity</p>
            <h2 id="lunch-sizes">15L or 25L: which lunch bag capacity do you need?</h2>
          </div>
          <div className="seo-prose">
            <p>
              Capacity is the inside volume, not the footprint. The 15L is one
              person’s lunch: a lunchbox, a 500 ml bottle in the side mesh pocket,
              a snack, and cutlery in the front zip pocket. The 25L is a full day or
              two people: two lunchboxes, a 1 litre bottle and fruit, plus the
              utensil straps the 15L does not have.
            </p>
            <p>
              If you carry one lunch on the commute, the 15L is the easier bag. If
              you pack for a double shift, a picnic or someone else, take the 25L;
              it still fits on a passenger seat and under a desk.
            </p>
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
                      <SeoLink href={`/shop/${product.id}`} onNav={onNav}>
                        {product.size}
                      </SeoLink>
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
            Both sizes use the same PEVA lining, removable strap and pocket layout.{" "}
            <SeoLink href="/sizes" onNav={onNav}>
              Compare 15L and 25L side by side
            </SeoLink>
            .
          </p>
          <p className="seo-caption">
            Packing for a 12-hour shift, a desk day or a night shift?{" "}
            <SeoLink href="/lunch-bag-for-work" onNav={onNav}>
              The work lunch bag guide
            </SeoLink>{" "}
            goes through both sizes, the commute and the long day.
          </p>
        </section>

        <section className="seo-section" aria-labelledby="lunch-fit">
          <div className="seo-section-head" data-reveal>
            <p className="eyebrow">What fits</p>
            <h2 id="lunch-fit">What fits in a 15L or 25L lunch bag?</h2>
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
                <SeoLink href={`/shop/${product.id}`} onNav={onNav}>
                  View {product.size} <ArrowRight size={14} />
                </SeoLink>
              </article>
            ))}
            <article data-reveal>
              <span>Still deciding?</span>
              <h3>Compare 15L and 25L.</h3>
              <ul>
                <li>Same PEVA lining, strap and pockets</li>
                <li>25L adds utensil straps</li>
                <li>Both fit under a desk</li>
              </ul>
              <SeoLink href="/sizes" onNav={onNav}>
                Open the size guide <ArrowRight size={14} />
              </SeoLink>
            </article>
          </div>
        </section>

        <section className="seo-section" aria-labelledby="lunch-where" data-reveal>
          <div className="seo-section-head">
            <p className="eyebrow">Where it goes</p>
            <h2 id="lunch-where">The commute, the desk, the shift, the picnic.</h2>
          </div>
          <div className="seo-materials">
            <div>
              <span>Commute</span>
              <p>The 15L disappears into a tote, and the strap comes off when the train is full.</p>
            </div>
            <div>
              <span>Desk day</span>
              <p>The wide zip opens flat on a counter, and the structured base keeps the bag upright.</p>
            </div>
            <div>
              <span>12-hour shift</span>
              <p>The 25L takes two containers, a litre of water and an ice pack for the second meal.</p>
            </div>
            <div>
              <span>Picnic</span>
              <p>The 25L holds lunch for two, with a cold start and an ice pack in the shade.</p>
            </div>
          </div>
          <p className="seo-caption">
            Packing for a shift?{" "}
            <SeoLink href="/lunch-bag-for-work" onNav={onNav}>
              The work lunch bag guide
            </SeoLink>{" "}
            goes through both sizes, the commute and the long day.
          </p>
        </section>

        <section className="seo-section" aria-labelledby="lunch-durability">
          <div className="seo-section-head" data-reveal>
            <p className="eyebrow">Durability</p>
            <h2 id="lunch-durability">Is the lunch bag durable enough for every day?</h2>
          </div>
          <div className="seo-prose" data-reveal>
            <p>
              The shell is Oxford fabric: a tight, textured weave chosen because it
              takes the knocks of a commute and wipes clean at the end of the week.
              The base is structured, so the bag stands up on a counter instead of
              collapsing into the lunch, and the wide zip opens flat so you are not
              wrenching the opening every morning.
            </p>
            <p>
              The parts that decide how long a fabric lunch bag lasts are the zip,
              the base and the lining. Here the lining is PEVA: liquids stay on the
              surface instead of soaking into the shell, which is what turns a lunch
              bag sour. We don’t publish an abrasion rating or a lifetime warranty;
              we do publish how to look after it.
            </p>
          </div>
          <div className="seo-materials">
            <div>
              <span>Outer</span>
              <p>Oxford fabric, wipe clean.</p>
            </div>
            <div>
              <span>Lining</span>
              <p>Leak-proof PEVA lining, wipe clean.</p>
            </div>
            <div>
              <span>Base &amp; zip</span>
              <p>Structured base, wide zip that opens flat.</p>
            </div>
            <div>
              <span>Strap &amp; pockets</span>
              <p>
                Removable shoulder strap, front zip pocket, side mesh pocket, lid
                mesh pocket.
              </p>
            </div>
          </div>
          <div className="seo-detail-grid" data-reveal-group>
            <figure data-reveal="media">
              <img
                src="/images/real/open-grey.webp"
                alt="Open Little Else insulated lunch bag showing the wipe-clean PEVA lining"
                loading="eager"
              />
              <figcaption>PEVA lining</figcaption>
            </figure>
            <figure data-reveal="media">
              <img
                src="/images/real/pocket-grey.webp"
                alt="Front zip pocket and side mesh bottle pocket on the Little Else insulated lunch bag"
                loading="eager"
              />
              <figcaption>Front pocket</figcaption>
            </figure>
            <figure data-reveal="media">
              <img
                src="/images/real/packed-grey.webp"
                alt="Little Else 25L insulated lunch bag packed with lunchboxes, a bottle and fruit"
                loading="eager"
              />
              <figcaption>Packed for the day</figcaption>
            </figure>
            <figure data-reveal="media">
              <img
                src="/images/real/inuse-grey.webp"
                alt="Little Else insulated lunch bag carried over the shoulder on a commute"
                loading="eager"
              />
              <figcaption>Shoulder strap</figcaption>
            </figure>
          </div>
          <p className="seo-caption">
            Hardware shown is a pre-production sample. Don’t overfill the bag, carry
            it by the handles when it is heavy, and wipe spills before they dry.
          </p>
        </section>

        <section className="seo-section" aria-labelledby="lunch-cleaning" data-reveal>
          <div className="seo-section-head">
            <p className="eyebrow">Cleaning</p>
            <h2 id="lunch-cleaning">How to clean an insulated lunch bag.</h2>
          </div>
          <div className="seo-prose">
            <p>
              The PEVA lining is what makes this bag easy to clean: a damp cloth and
              mild soap take care of most spills, and nothing soaks through to the
              fabric. Empty it at the end of the day rather than leaving a container
              inside overnight — that is the habit that keeps a lunch bag from
              smelling.
            </p>
          </div>
          <div className="seo-materials">
            <div>
              <span>01 Empty</span>
              <p>Take the food and containers out after lunch. Don’t store leftovers in the bag.</p>
            </div>
            <div>
              <span>02 Wipe</span>
              <p>Wipe the lining with a damp cloth and mild soap. Get into the corners and along the zip.</p>
            </div>
            <div>
              <span>03 Wash</span>
              <p>Hand wash with mild soap when it needs more than a wipe. Rinse and do not bleach.</p>
            </div>
            <div>
              <span>04 Dry</span>
              <p>Air dry the bag open, away from direct heat. Never tumble dry.</p>
            </div>
          </div>
          <p className="seo-caption">
            Do not machine wash, bleach or tumble dry; machine washing can distort
            the insulated body and the structured base. The care label on the bag
            takes priority. Full{" "}
            <SeoLink href="/help" onNav={onNav}>
              care and food-safety notes
            </SeoLink>
            .
          </p>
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
            <SeoLink href="/shop" onNav={onShop} className="button">
              Shop the insulated lunch bag <ArrowRight size={15} />
            </SeoLink>
            <SeoLink href="/little-else" onNav={onNav}>
              About Little Else
            </SeoLink>
          </div>
          <p className="seo-caption" data-reveal>
            Shop by size:{" "}
            <SeoLink href="/shop/lunch-bag-15l" onNav={onNav}>
              15L insulated lunch bag
            </SeoLink>{" "}
            or{" "}
            <SeoLink href="/shop/lunch-bag-25l" onNav={onNav}>
              25L insulated lunch bag
            </SeoLink>
            .
          </p>
          <p className="seo-caption" data-reveal>
            Buying in the US?{" "}
            <SeoLink href="/tiktok-shop" onNav={onNav}>
              See how TikTok Shop works
            </SeoLink>
            . New videos are on{" "}
            <TikTokProfileLink className="inline-link" campaign="lunch-bag-seo">
              @littleelse.official
            </TikTokProfileLink>
            .
          </p>
        </section>
      </article>
    </main>
  );
}

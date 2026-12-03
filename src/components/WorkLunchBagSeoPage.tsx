import { ArrowRight } from "lucide-react";
import { fromPrice, money, sortProducts, type Product } from "../../shared/catalog";
import { workLunchBagFaqs } from "../../shared/seo";
import { FaqList } from "./Faq";
import { ProductImage } from "./ProductImage";
import { SeoLink } from "./SeoLink";

type Props = {
  products: Product[];
  onShop: () => void;
  onNav: (path: string) => void;
};

export function WorkLunchBagSeoPage({ products, onShop, onNav }: Props) {
  const sizes = sortProducts(products.filter((p) => p.category === "lunch-bags"));
  const fifteen = sizes.find((p) => p.sizeKey === "15l") || sizes[0];
  const twentyFive = sizes.find((p) => p.sizeKey === "25l") || sizes[1];

  return (
    <main className="page seo-page">
      <article>
        <section
          className="seo-hero seo-product-hero"
          aria-labelledby="work-seo-title"
          data-reveal-group
        >
          <div className="seo-hero-copy" data-reveal>
            <p className="eyebrow">Lunch bag for work</p>
            <h1 id="work-seo-title">A lunch bag for work — and the shift after it.</h1>
            <p>
              Two sizes for two kinds of working day. The 15L carries a lunchbox, a
              drink and a snack on the commute; the 25L carries two containers, a
              litre of water and the food for a twelve-hour shift. Both have a
              leak-proof PEVA lining, a wipe-clean inside and a strap you can take
              off.
            </p>
            <div className="seo-price-line">
              <span>From {money(fromPrice(fifteen))}</span>
              <span>15L / 25L</span>
              <span>Black / Grey / Navy</span>
            </div>
            <div className="seo-actions">
              <SeoLink href="/shop" onNav={onShop} className="button">
                Shop the work lunch bag <ArrowRight size={15} />
              </SeoLink>
              <SeoLink href="/sizes" onNav={onNav}>
                Compare 15L and 25L <ArrowRight size={14} />
              </SeoLink>
            </div>
          </div>
          <figure
            className="seo-hero-figure seo-product-figure"
            data-reveal="media"
            data-reveal-delay="90"
          >
            <ProductImage
              product={twentyFive ?? fifteen}
              variantId="grey"
              view="inuse"
              eager
            />
            <figcaption>
              <span>The Lunch Bag — 25L / Grey</span>
              <span>On the way in</span>
            </figcaption>
          </figure>
        </section>

        <section className="seo-section" aria-labelledby="work-commute" data-reveal>
          <div className="seo-section-head">
            <p className="eyebrow">The commute</p>
            <h2 id="work-commute">The commute: 15L, one lunchbox, one bottle.</h2>
          </div>
          <div className="seo-prose">
            <p>
              Most working mornings are a bag inside a bag: a tote, a backpack, a
              laptop bag, and lunch somewhere in it. The 15L is the one that
              disappears into the bag you already carry — a lunchbox, a 500&nbsp;ml
              bottle in the side mesh pocket, fruit, and cutlery and a phone in the
              front zip pocket. It stands up on the counter while you pack it and
              opens flat when you get there.
            </p>
            <p>
              The lining is leak-proof PEVA, so a yoghurt that opens on the train
              stays in the bag and not on your coat. The strap comes off when the
              carriage is full and you would rather carry it by the handles.
            </p>
          </div>
          <div className="seo-materials">
            <div>
              <span>On the train</span>
              <p>
                Removable shoulder strap, or carry it by the handles when the
                carriage is full.
              </p>
            </div>
            <div>
              <span>In the rain</span>
              <p>
                The Oxford shell wipes dry. The zip is not a sealed cooler lid, so
                keep the bag upright.
              </p>
            </div>
            <div>
              <span>At the desk</span>
              <p>
                A wide zip that opens flat, and a front pocket for cutlery and a
                phone.
              </p>
            </div>
            <div>
              <span>Back home</span>
              <p>
                Wipe the lining with a damp cloth, then leave the bag open to air
                dry.
              </p>
            </div>
          </div>
        </section>

        <section className="seo-section" aria-labelledby="work-desk" data-reveal>
          <div className="seo-section-head">
            <p className="eyebrow">The desk day</p>
            <h2 id="work-desk">The desk day: a bag that opens flat on the counter.</h2>
          </div>
          <div className="seo-prose">
            <p>
              The office kitchen is the size of a cupboard and the counter is
              shared. A work lunch bag has to behave: stand up on its own, open
              flat, and let you reach the container without taking everything out.
              The structured base and the wide zip do that. The front pocket takes
              cutlery and a phone, so finding a fork does not become a tour of the
              office.
            </p>
            <p>
              If your office has a fridge, the bag can go in it; wipe the outside
              dry before it goes back in your tote. If it does not, pack cold and
              add an ice pack. The lining slows the change in temperature — it does
              not turn a desk drawer into a fridge.
            </p>
          </div>
        </section>

        <section className="seo-section" aria-labelledby="work-shift" data-reveal>
          <div className="seo-section-head">
            <p className="eyebrow">The long shift</p>
            <h2 id="work-shift">The 12-hour shift: 25L, two containers, an ice pack.</h2>
          </div>
          <div className="seo-prose">
            <p>
              A twelve-hour shift is not a lunch break. It is breakfast, lunch, and
              the snack you eat standing up at four. The 25L is built for that: two
              lunchboxes, a one-litre bottle in the side pocket, fruit, and the
              utensil straps inside the front pocket, so the fork is where you left
              it.
            </p>
            <p>
              Pack it cold, add an ice pack, and keep it out of direct sun. The bag
              slows the change in temperature; it does not publish an hour count,
              because the honest answer depends on the food, the fill, the room and
              the ice pack. For a shift that long, treat the ice pack as part of the
              lunch.
            </p>
          </div>
          <div className="seo-materials">
            <div>
              <span>15L</span>
              <p>One lunch, one drink, one commute.</p>
            </div>
            <div>
              <span>25L</span>
              <p>Two lunches, a litre of water, a long shift.</p>
            </div>
            <div>
              <span>Both</span>
              <p>
                Leak-proof PEVA lining, removable strap, front zip pocket and side
                mesh bottle pocket.
              </p>
            </div>
            <div>
              <span>Ice pack</span>
              <p>
                Fits inside. Start with cold food, and keep the bag out of the sun.
              </p>
            </div>
          </div>
          <p className="seo-caption">
            Packing for two meals?{" "}
            <SeoLink href="/shop/lunch-bag-25l" onNav={onNav}>
              25L insulated lunch bag
            </SeoLink>{" "}
            — or{" "}
            <SeoLink href="/shop/lunch-bag-15l" onNav={onNav}>
              the 15L
            </SeoLink>{" "}
            for a single lunch.
          </p>
        </section>

        <section className="seo-section" aria-labelledby="work-night" data-reveal>
          <div className="seo-section-head">
            <p className="eyebrow">Night shift</p>
            <h2 id="work-night">Night shift, day shift, double shift.</h2>
          </div>
          <div className="seo-prose">
            <p>
              The days that run into each other are the ones that punish a small
              bag. A 25L packs breakfast and lunch at the same time, so the second
              meal is not an afterthought at midnight. The same bag works for a
              double, a late train and the drive home, and it still fits on a
              passenger seat or under a desk.
            </p>
          </div>
        </section>

        <section className="seo-section" aria-labelledby="work-jobs" data-reveal>
          <div className="seo-section-head">
            <p className="eyebrow">Who it is for</p>
            <h2 id="work-jobs">
              If your job is a list: nurses, teachers, site crews, drivers.
            </h2>
          </div>
          <div className="seo-prose">
            <p>
              We did not make a different lunch bag for every job. A nurse on a
              twelve-hour shift, a teacher with a desk drawer, a crew with a site
              trailer and no fridge, a driver with a cab and a thermos — they are
              all packing the same problem: food that has to survive a day away
              from a kitchen. The 15L is for one meal; the 25L is for the days that
              need two. The rest is the lining, the strap and the pockets.
            </p>
          </div>
          <p className="seo-caption">
            New to the bag?{" "}
            <SeoLink href="/lunch-bag" onNav={onNav}>
              Read the insulated lunch bag guide
            </SeoLink>
            .
          </p>
        </section>

        <section className="seo-section" aria-labelledby="work-limits" data-reveal>
          <div className="seo-section-head">
            <p className="eyebrow">Honestly</p>
            <h2 id="work-limits">What it does not do.</h2>
          </div>
          <div className="seo-materials">
            <div>
              <span>It is not a fridge</span>
              <p>
                It slows the change in temperature. For a long day, start cold and
                add an ice pack.
              </p>
            </div>
            <div>
              <span>It is not a hard cooler</span>
              <p>
                Soft-sided, with a zip that is not a sealed cooler lid. Keep it
                upright.
              </p>
            </div>
            <div>
              <span>It is not machine washable</span>
              <p>
                Wipe the PEVA lining, hand wash when it needs more, air dry open.
                Never tumble dry.
              </p>
            </div>
            <div>
              <span>It is not a cup holder</span>
              <p>
                The side mesh pocket holds a 500&nbsp;ml bottle on the 15L and a
                1&nbsp;litre bottle on the 25L. Check your cup before you rely on
                it.
              </p>
            </div>
          </div>
          <p className="seo-caption">
            The full{" "}
            <SeoLink href="/help" onNav={onNav}>
              care and food-safety notes
            </SeoLink>{" "}
            cover cleaning, insulation and what to pack.
          </p>
        </section>

        <section className="seo-faq" aria-labelledby="work-faq-title" data-reveal>
          <div className="seo-section-head">
            <p className="eyebrow">Questions</p>
            <h2 id="work-faq-title">The work lunch bag, answered.</h2>
          </div>
          <FaqList
            items={workLunchBagFaqs.map((item) => ({ ...item, topic: "Lunch bag" }))}
          />
        </section>

        <section className="seo-cta" data-reveal-group>
          <p className="eyebrow" data-reveal>
            Choose a size
          </p>
          <h2 data-reveal>Two sizes. Three colours.</h2>
          <div className="seo-actions" data-reveal>
            <SeoLink href="/shop" onNav={onShop} className="button">
              Shop the lunch bag <ArrowRight size={15} />
            </SeoLink>
            <SeoLink href="/sizes" onNav={onNav}>
              Open the size guide
            </SeoLink>
          </div>
          <p className="seo-caption" data-reveal>
            Packing for a shift? Start with the{" "}
            <SeoLink href="/shop/lunch-bag-25l" onNav={onNav}>
              25L lunch bag
            </SeoLink>
            . One lunch and a commute?{" "}
            <SeoLink href="/shop/lunch-bag-15l" onNav={onNav}>
              Take the 15L
            </SeoLink>
            . Buying in the US?{" "}
            <SeoLink href="/tiktok-shop" onNav={onNav}>
              See how TikTok Shop works
            </SeoLink>
            .
          </p>
        </section>
      </article>
    </main>
  );
}

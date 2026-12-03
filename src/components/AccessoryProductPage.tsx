import { money, type Product } from "../../shared/catalog";
import { BuyLink } from "./BuyLink";
import { ProductImage } from "./ProductImage";

type Props = {
  product: Product;
  variant: string;
  onBack: () => void;
  onVariant: (id: string) => void;
};

export function AccessoryProductPage({
  product,
  variant,
  onBack,
  onVariant,
}: Props) {
  const selected =
    product.variants.find((item) => item.id === variant) || product.variants[0];

  return (
    <main className="product-page accessory-product-page">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb" data-reveal>
          <button onClick={onBack}>Shop</button>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{product.name}</span>
        </nav>

        <div className="pdp accessory-pdp" data-reveal-group>
          <div className="pdp-gallery">
            <div className="pdp-main" data-reveal="media" data-reveal-delay="0">
              <ProductImage
                product={product}
                variantId={selected.id}
                view="front"
                eager
              />
            </div>
          </div>

          <div className="pdp-info" data-reveal data-reveal-delay="150">
            <p className="eyebrow">The collection — {product.size}</p>
            <h1>{product.name}</h1>
            <p className="pdp-price">{money(selected.price)}</p>
            <p className="pdp-sub">{product.subtitle}</p>

            <dl className="pdp-facts">
              <div>
                <dt>Material</dt>
                <dd>{product.material}</dd>
              </div>
              <div>
                <dt>Dimensions</dt>
                <dd>{product.dimensions}</dd>
              </div>
            </dl>

            <div className="pdp-option">
              <span className="option-label">
                Colour / size — <strong>{selected.name}</strong>
              </span>
              <div className="accessory-variants">
                {product.variants.map((item) => (
                  <button
                    key={item.id}
                    className={selected.id === item.id ? "is-selected" : ""}
                    onClick={() => onVariant(item.id)}
                    aria-pressed={selected.id === item.id}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="pdp-buy">
              <BuyLink
                product={product}
                variantId={selected.id}
                className="button button-wide"
                campaign="pdp"
              />
            </div>

            <p className="pdp-ship">
              Shipping &amp; taxes calculated in TikTok Shop · 30-day returns
            </p>

            <div className="pdp-accordions">
              <details open>
                <summary>Details</summary>
                <p>{product.story}</p>
                <p className="accordion-note">
                  Placeholder product. Image, material and sizing are sample
                  data.
                </p>
              </details>
              <details>
                <summary>Care</summary>
                <p>
                  Follow the care label. Cool wash, dry flat, do not tumble dry.
                  Final care instructions will be published before launch.
                </p>
              </details>
              <details>
                <summary>Delivery &amp; returns</summary>
                <p>
                  Shipping, taxes and returns are handled in TikTok Shop. This
                  is a collection preview, so nothing is charged here.
                </p>
              </details>
            </div>

            <p className="pdp-note">
              This is a collection preview. The Yoga Sock and One-Piece are
              placeholder products until final samples are photographed and
              specified.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { money, sortProducts, type Product } from "../../shared/catalog";
import { useDismiss } from "../lib/motion";
import { BuyLink } from "./BuyLink";
import { ProductImage } from "./ProductImage";

type Props = {
  product: Product;
  products: Product[];
  initialVariant?: string;
  onClose: () => void;
};

export function QuickView({
  product,
  products,
  initialVariant,
  onClose,
}: Props) {
  const [activeProduct, setActiveProduct] = useState(product);
  const dialog = useRef<HTMLDialogElement>(null);
  const { closing, dismiss } = useDismiss(onClose);
  const [variantId, setVariantId] = useState(() => {
    return (
      product.variants.find((variant) => variant.id === initialVariant)?.id ||
      product.variants[0].id
    );
  });
  const selected =
    activeProduct.variants.find((variant) => variant.id === variantId) ||
    activeProduct.variants[0];
  const lunchSizes = sortProducts(
    products.filter((item) => item.category === "lunch-bags"),
  );

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const element = dialog.current!;
    element.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
      previous?.focus();
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      className={`quick-view ${closing ? "is-closing" : ""}`}
      aria-label={`${activeProduct.name} — quick view`}
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) dismiss();
      }}
    >
      <div className="quick-view-content">
        <button
          className="quick-view-close"
          onClick={dismiss}
          aria-label="Close quick view"
        >
          <X size={19} />
        </button>

        <div className="quick-view-media">
          <ProductImage
            product={activeProduct}
            variantId={selected.id}
            view="front"
            eager
          />
        </div>

        <div className="quick-view-info">
          <p className="eyebrow">
            {activeProduct.category === "lunch-bags"
              ? "The lunch bag"
              : "The collection"}{" "}
            — {activeProduct.size}
          </p>
          <h2>{activeProduct.name}</h2>
          <p className="quick-view-price">{money(selected.price)}</p>
          <p className="quick-view-desc">{activeProduct.subtitle}</p>

          <dl className="quick-view-specs">
            <div>
              <dt>Material</dt>
              <dd>{activeProduct.material}</dd>
            </div>
            <div>
              <dt>{activeProduct.category === "lunch-bags" ? "Dimensions" : "Sizing"}</dt>
              <dd>{activeProduct.dimensions}</dd>
            </div>
          </dl>

          {activeProduct.category === "lunch-bags" && lunchSizes.length > 1 ? (
            <div className="quick-view-option">
              <span className="option-label">
                Size — <strong>{activeProduct.size}</strong>
              </span>
              <div className="quick-view-variants">
                {lunchSizes.map((item) => (
                  <button
                    key={item.id}
                    className={activeProduct.id === item.id ? "is-selected" : ""}
                    onClick={() => {
                      setActiveProduct(item);
                    }}
                    aria-pressed={activeProduct.id === item.id}
                  >
                    {item.size}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          <div className="quick-view-option">
            <span className="option-label">
              {activeProduct.category === "lunch-bags"
                ? "Colour"
                : "Colour / size"}{" "}
              — <strong>{selected.name}</strong>
            </span>
            <div className="quick-view-variants">
              {activeProduct.variants.map((variant) => (
                <button
                  key={variant.id}
                  className={selected.id === variant.id ? "is-selected" : ""}
                  onClick={() => {
                    setVariantId(variant.id);
                  }}
                  aria-pressed={selected.id === variant.id}
                >
                  {variant.name}
                </button>
              ))}
            </div>
          </div>

          <div className="quick-view-buy">
            <BuyLink
              product={activeProduct}
              variantId={selected.id}
              className="button button-wide"
              campaign="quick-view"
            />
          </div>

          <p className="quick-view-ship">
            Payment, shipping and returns happen on TikTok Shop.
          </p>

          {activeProduct.category !== "lunch-bags" ? (
            <p className="quick-view-note">
              Placeholder product. Image, SKU, price and sizing are sample data
              for the collection preview.
            </p>
          ) : null}
        </div>
      </div>
    </dialog>
  );
}

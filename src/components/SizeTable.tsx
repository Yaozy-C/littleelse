import { fromPrice, money, sortProducts, type Product } from "../../shared/catalog";
import { ProductImage } from "./ProductImage";

export function SizeTable({
  products,
  currentId,
  onOpen,
}: {
  products: Product[];
  currentId?: string;
  onOpen: (product: Product) => void;
}) {
  const sizes = sortProducts(products.filter((p) => p.category === "lunch-bags"));
  return (
    <>
    <p className="size-table-hint">Swipe to compare sizes →</p>
    <div className="size-table-wrap">
      <table className="size-table">
        <thead>
          <tr>
            <th scope="col">The bag</th>
            {sizes.map((product) => (
              <th scope="col" key={product.id} className={product.id === currentId ? "is-current" : ""}>
                <ProductImage product={product} variantId="grey" />
                <strong>{product.size}</strong>
                <span>{product.subtitle}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Dimensions</th>
            {sizes.map((product) => (
              <td key={product.id}>{product.dimensions}</td>
            ))}
          </tr>
          <tr>
            <th scope="row">What fits</th>
            {sizes.map((product) => (
              <td key={product.id}>
                <ul>
                  {product.fits.slice(0, 4).map((fit) => (
                    <li key={fit}>{fit}</li>
                  ))}
                </ul>
              </td>
            ))}
          </tr>
          <tr>
            <th scope="row">Best for</th>
            {sizes.map((product) => (
              <td key={product.id}>{product.bestFor}</td>
            ))}
          </tr>
          <tr>
            <th scope="row">Price</th>
            {sizes.map((product) => (
              <td key={product.id} className="size-table-price">
                {money(fromPrice(product))}
              </td>
            ))}
          </tr>
          <tr>
            <th scope="row">
              <span className="sr-only">View</span>
            </th>
            {sizes.map((product) => (
              <td key={product.id}>
                <a
                  className="text-link"
                  href={`/shop/${product.id}`}
                  onClick={(event) => {
                    event.preventDefault();
                    onOpen(product);
                  }}
                >
                  {product.id === currentId ? "You are here" : `View ${product.size}`}
                </a>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
    </>
  );
}

export type ShopFilter = "all" | "lunch-bags" | "yoga" | "one-pieces";

const filters: { id: ShopFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "lunch-bags", label: "Lunch" },
  { id: "yoga", label: "Yoga" },
  { id: "one-pieces", label: "One-pieces" },
];

type Props = {
  filter: ShopFilter;
  onFilter: (filter: ShopFilter) => void;
  counts: Record<ShopFilter, number>;
};

export function ShopBanner({ filter, onFilter, counts }: Props) {
  const available = filters.filter(
    (item) => item.id === "all" || counts[item.id] > 0,
  );
  const names = [
    counts["lunch-bags"] > 0 ? "Lunch bags" : "",
    counts.yoga > 0 ? "yoga socks" : "",
    counts["one-pieces"] > 0 ? "one-pieces" : "",
  ].filter(Boolean);
  const list = names.join(", ");
  const onlyLunch =
    counts["lunch-bags"] > 0 && counts.yoga === 0 && counts["one-pieces"] === 0;
  const lede = onlyLunch
    ? "Two sizes, three colours, one shape: the insulated lunch bag, in 15L and 25L."
    : list
      ? `${list.charAt(0).toUpperCase()}${list.slice(1)}. Objects for the hours in between.`
      : "Objects for the hours in between.";

  return (
    <header className="shop-masthead" data-reveal-group>
      <div className="shop-masthead-top" data-reveal>
        <p className="eyebrow">Little Else — Shop</p>
        <p className="shop-masthead-meta">{counts.all} objects</p>
      </div>

      <div className="shop-masthead-grid">
        <h1 data-reveal>The lunch bag collection.</h1>

        <div className="shop-masthead-aside" data-reveal>
          <p className="shop-masthead-lede">{lede}</p>

          <nav className="shop-index" aria-label="Filter by category">
            {available.map((item) => (
              <button
                key={item.id}
                className={filter === item.id ? "is-current" : ""}
                aria-pressed={filter === item.id}
                onClick={() => onFilter(item.id)}
              >
                <span className="shop-index-label">{item.label}</span>
                <span className="shop-index-count">{counts[item.id]}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}

import { useEffect, useState, type FormEvent } from "react";
import { Search } from "lucide-react";
import { api } from "../lib/api";
import { Wordmark } from "./Graphics";
import { tiktokStoreLink, withTikTokTracking } from "../../shared/tiktok-shop";

export type RouteName = "home" | "story" | "brand-seo" | "journal" | "shop" | "lunch-bag" | "product" | "sizes" | "help";

const navItems: { label: string; path: string; name: RouteName }[] = [
  { label: "Shop", path: "/shop", name: "shop" },
  { label: "Journal", path: "/journal", name: "journal" },
  { label: "Our story", path: "/story", name: "story" },
  { label: "Help", path: "/help", name: "help" },
];

export function Header({
  current,
  onHome,
  onNav,
  onShop,
  onSearch,
}: {
  current: RouteName;
  onHome: () => void;
  onNav: (path: string) => void;
  onShop: () => void;
  onSearch: () => void;
}) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = () => setOpen(false);
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("popstate", close);
    window.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("popstate", close);
      window.removeEventListener("keydown", escape);
    };
  }, []);
  function go(action: () => void) {
    setOpen(false);
    action();
  }
  return (
    <>
      <header className="site-header">
        <div className="header-main">
          <button className="wordmark-button" onClick={() => go(onHome)} aria-label="Little Else home">
            <Wordmark />
          </button>
          <nav className="main-nav" aria-label="Main navigation">
            {navItems.map((item) => (
              <button
                key={item.path}
                className={current === item.name ? "is-current" : ""}
                aria-current={current === item.name ? "page" : undefined}
                onClick={item.name === "shop" ? onShop : () => onNav(item.path)}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="header-actions">
            <button className="header-search" onClick={onSearch} aria-label="Search products">
              <Search size={17} />
              <span>Search</span>
            </button>
            <button
              className="mobile-menu"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
        {open && (
          <div className="mobile-drawer" id="mobile-navigation">
            <nav aria-label="Mobile navigation">
              {navItems.map((item) => (
                <button
                  key={item.path}
                  className={current === item.name ? "is-current" : ""}
                  onClick={() => go(item.name === "shop" ? onShop : () => onNav(item.path))}
                >
                  {item.label}
                </button>
              ))}
              <button onClick={() => go(onSearch)}>Search</button>
            </nav>
            <div className="mobile-drawer-foot">
              <span>Payment &amp; delivery on TikTok Shop</span>
              <span>USD $ / EN</span>
            </div>
          </div>
        )}
      </header>
    </>
  );
}

export function Footer({
  onNav,
  onShop,
  onSearch,
  onPreview,
}: {
  onNav: (path: string) => void;
  onShop: () => void;
  onSearch: () => void;
  onPreview: () => void;
}) {
  const [state, setState] = useState({ pending: false, message: "", error: false });
  const store = tiktokStoreLink();
  async function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    setState({ pending: true, message: "", error: false });
    try {
      const result = await api<{ message: string }>("/api/newsletter", {
        email: values.get("email"),
        consent: values.get("consent") === "on",
      });
      setState({ pending: false, message: result.message, error: false });
      form.reset();
    } catch (error) {
      setState({ pending: false, message: (error as Error).message, error: true });
    }
  }
  return (
    <footer className="site-footer" data-reveal-group>
      <div className="footer-top">
        <div className="footer-brand" data-reveal>
          <Wordmark className="footer-wordmark" />
          <p className="footer-tagline">The little else is the point.</p>
          <p className="footer-note">
            Accessories for the hours in between. Lunch bags, yoga socks and
            one-pieces — the collection is growing.
          </p>
        </div>
        <div className="footer-letter" data-reveal>
          <p className="footer-label">The Little Letter</p>
          <p className="footer-letter-copy">
            New colours, small batches, and the occasional note from the studio.
          </p>
          <form onSubmit={subscribe}>
            <div className="footer-email">
              <label className="sr-only" htmlFor="footer-email">
                Your email address
              </label>
              <input
                id="footer-email"
                name="email"
                type="email"
                placeholder="Email address"
                required
                maxLength={254}
              />
              <button disabled={state.pending}>
                {state.pending ? "Saving" : "Subscribe"}
              </button>
            </div>
            <label className="footer-consent">
              <input type="checkbox" name="consent" required />I agree to receive
              occasional news from Little Else.
            </label>
            <p className={`footer-message ${state.error ? "error" : ""}`} aria-live="polite">
              {state.message || "Preview: sign-ups are saved locally. No emails are sent."}
            </p>
          </form>
        </div>
      </div>
      <div className="footer-bottom" data-reveal>
        <div className="footer-links">
          <div>
            <h3>Shop</h3>
            <button onClick={onShop}>The collection</button>
            <button onClick={() => onNav("/lunch-bag")}>Lunch bag guide</button>
            <button onClick={() => onNav("/sizes")}>Size guide</button>
            {store ? (
              <a
                href={withTikTokTracking(store, "footer")}
                target="_blank"
                rel="noopener"
              >
                TikTok Shop
              </a>
            ) : null}
            <button onClick={onSearch}>Search</button>
          </div>
          <div>
            <h3>Help</h3>
            <button onClick={() => onNav("/help")}>Shipping &amp; returns</button>
            <button onClick={() => onNav("/help")}>Care</button>
            <button onClick={() => onNav("/help")}>Questions</button>
          </div>
          <div>
            <h3>About</h3>
            <button onClick={() => onNav("/story")}>Our story</button>
            <button onClick={onShop}>The collection</button>
            <button onClick={onPreview}>Preview details</button>
          </div>
        </div>
        <div className="footer-legal">
          <span>© {new Date().getFullYear()} Little Else</span>
          <span>Accessories</span>
          <span>USD $ / EN</span>
        </div>
      </div>
    </footer>
  );
}

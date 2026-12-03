import { ExternalLink } from "lucide-react";
import type { Product } from "../../shared/catalog";
import {
  tiktokLinkTarget,
  tiktokProductLink,
  withTikTokTracking,
} from "../../shared/tiktok-shop";

type Props = {
  product: Product;
  variantId: string;
  className?: string;
  label?: string;
  campaign?: string;
};

/**
 * The single purchase action across the site: opens the matching TikTok Shop
 * listing. Products without a listing render as an inert "Coming soon" rather
 * than a dead link.
 */
export function BuyLink({
  product,
  variantId,
  className = "",
  label = "Buy on TikTok Shop",
  campaign = "site",
}: Props) {
  const classes = [className, "buy-link"].filter(Boolean).join(" ");
  const href = tiktokProductLink(product.id, variantId);

  if (!href) {
    return (
      <span className={`${classes} buy-link-soon`}>Coming soon</span>
    );
  }

  return (
    <a
      className={classes}
      href={withTikTokTracking(href, campaign)}
      target={tiktokLinkTarget()}
      rel="noopener"
    >
      {label} <ExternalLink size={13} aria-hidden="true" />
    </a>
  );
}

import type { ReactNode } from "react";
import {
  tiktokLinkTarget,
  tiktokProfileLink,
  withTikTokTracking,
} from "../../shared/tiktok-shop";

type Props = {
  className?: string;
  campaign?: string;
  children: ReactNode;
};

/** Outbound link to the official Little Else TikTok account. */
export function TikTokProfileLink({
  className = "text-link",
  campaign = "site",
  children,
}: Props) {
  const href = tiktokProfileLink();
  if (!href) return null;

  return (
    <a
      className={className}
      href={withTikTokTracking(href, campaign)}
      target={tiktokLinkTarget()}
      rel="me noopener"
    >
      {children}
    </a>
  );
}

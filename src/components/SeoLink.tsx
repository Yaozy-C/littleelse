import type { MouseEvent, ReactNode } from "react";

type Props = {
  href: string;
  onNav: (path: string) => void;
  className?: string;
  children: ReactNode;
};

/**
 * A real anchor for internal links so crawlers can follow them, with the
 * History API taking over on a plain click.
 */
export function SeoLink({ href, onNav, className = "text-link", children }: Props) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNav(href);
  }

  return (
    <a className={className} href={href} onClick={handleClick}>
      {children}
    </a>
  );
}

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

/**
 * One shared motion rhythm for the storefront.
 *
 * Sections opt in with `data-reveal` and group themselves with
 * `data-reveal-group`. A single IntersectionObserver registers every element,
 * including nodes added later by filtering, route changes or dialogs, so the
 * timing stays consistent instead of each component inventing its own.
 */

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

const STAGGER_MS = 70;
const DEFAULT_MAX_STEPS = 5;

function columnCount(element: HTMLElement): number {
  const template = getComputedStyle(element).gridTemplateColumns;
  if (!template || template === "none") return 1;
  return template.trim().split(/\s+/).length;
}

function revealDelay(element: HTMLElement): number {
  const manual = element.dataset.revealDelay;
  if (manual) return Number(manual) || 0;
  const group = element.closest<HTMLElement>("[data-reveal-group]");
  if (!group) return 0;
  const items = Array.from(group.querySelectorAll<HTMLElement>("[data-reveal]"));
  const index = items.indexOf(element);
  if (index < 0) return 0;
  const columns = columnCount(group);
  const maxSteps = Number(group.dataset.revealStagger) || DEFAULT_MAX_STEPS;
  const step = columns > 1 ? index % columns : Math.min(index, maxSteps);
  return step * STAGGER_MS;
}

export function useMotionSystem() {
  useIsomorphicLayoutEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const root = document.documentElement;
    root.classList.add("motion-ready");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.add("reduce-motion");
      return;
    }

    const seen = new WeakSet<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-inview");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.01 },
    );

    const register = (element: HTMLElement) => {
      if (seen.has(element)) return;
      seen.add(element);
      element.style.setProperty("--reveal-delay", `${revealDelay(element)}ms`);
      observer.observe(element);
    };

    const scan = (node: ParentNode) => {
      if (node instanceof Element && node.matches("[data-reveal]")) {
        register(node as HTMLElement);
      }
      node.querySelectorAll?.<HTMLElement>("[data-reveal]").forEach(register);
    };

    scan(document);

    const mutations = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (node.nodeType === Node.ELEMENT_NODE) scan(node as Element);
        });
      }
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, []);
}

/**
 * Keeps a dialog mounted long enough to play its exit beat before the parent
 * unmounts it. The 220ms matches the drawer/modal exit keyframes.
 */
export function useDismiss(onClose: () => void, duration = 220) {
  const [closing, setClosing] = useState(false);
  const timer = useRef<number | null>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  const dismiss = useCallback(() => {
    if (timer.current !== null) return;
    setClosing(true);
    timer.current = window.setTimeout(() => {
      timer.current = null;
      closeRef.current();
    }, duration);
  }, [duration]);

  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    [],
  );

  return { closing, dismiss };
}

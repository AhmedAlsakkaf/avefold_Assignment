"use client";

import Lenis from "lenis";
import { MotionConfig } from "motion/react";
import { useEffect, useSyncExternalStore, type ReactNode } from "react";

// Lenis instance lives in a tiny external store so any component can
// read it (to pause scrolling, or to scroll programmatically).
let instance: Lenis | null = null;
const listeners = new Set<() => void>();

function setInstance(next: Lenis | null) {
  instance = next;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useLenis() {
  return useSyncExternalStore(subscribe, () => instance, () => null);
}

export function headerOffset() {
  if (typeof window === "undefined") return 0;
  const value = getComputedStyle(document.documentElement).getPropertyValue("--header-h");
  return -(parseFloat(value) || 80);
}

/** Where a section link should land: the section's heading, not the padding above it. */
function landingY(target: string) {
  if (target === "#top") return 0;
  const section = document.querySelector(target);
  if (!section) return null;
  const heading = section.querySelector(".h2, .display") ?? section;
  const gap = Math.min(48, window.innerHeight * 0.05);
  return Math.max(0, heading.getBoundingClientRect().top + window.scrollY + headerOffset() - gap);
}

/** Smoothly scroll to a selector (or a y position), falling back to native scrolling. */
export function scrollToTarget(target: string | number) {
  const y = typeof target === "number" ? target : landingY(target);
  if (y == null) return;
  if (instance) {
    instance.scrollTo(y, { duration: 1.4 });
    return;
  }
  window.scrollTo({ top: y });
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.095,
      wheelMultiplier: 1,
      prevent: (node) => node.closest?.("[data-lenis-prevent]") != null,
    });
    setInstance(lenis);

    // Recalculate the scroll limit once late-loading fonts and images settle.
    const resize = () => lenis.resize();
    document.fonts?.ready.then(resize);
    window.addEventListener("load", resize);

    // In-page links (#work, #contact…) land on the section heading.
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const link = (event.target as Element | null)?.closest?.("a[href^='#']");
      const hash = link?.getAttribute("href");
      if (!hash || hash === "#" || !document.querySelector(hash)) return;
      event.preventDefault();
      scrollToTarget(hash);
      history.replaceState(null, "", hash === "#top" ? location.pathname : hash);
    };
    document.addEventListener("click", onClick);

    return () => {
      window.removeEventListener("load", resize);
      document.removeEventListener("click", onClick);
      lenis.destroy();
      setInstance(null);
    };
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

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

/** Smoothly scroll to a selector, falling back to native scrolling. */
export function scrollToTarget(target: string | number) {
  if (instance) {
    instance.scrollTo(target, { offset: typeof target === "number" ? 0 : headerOffset(), duration: 1.4 });
    return;
  }
  if (typeof target === "number") {
    window.scrollTo({ top: target });
    return;
  }
  document.querySelector(target)?.scrollIntoView();
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.095,
      wheelMultiplier: 1,
      anchors: { offset: headerOffset(), duration: 1.4 },
      prevent: (node) => node.closest?.("[data-lenis-prevent]") != null,
    });
    setInstance(lenis);

    return () => {
      lenis.destroy();
      setInstance(null);
    };
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

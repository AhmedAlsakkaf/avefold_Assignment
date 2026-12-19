"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Dots for a horizontal scroll-snap row (used on mobile, where long lists become sliders).
 * Hidden by CSS when the row isn't scrollable.
 */
export function SliderDots({ track, count, label }: { track: RefObject<HTMLElement | null>; count: number; label: string }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      const items = Array.from(el.children) as HTMLElement[];
      const left = el.scrollLeft + el.clientWidth * 0.3;
      let index = 0;
      items.forEach((item, i) => {
        if (item.offsetLeft - el.offsetLeft <= left) index = i;
      });
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) index = items.length - 1;
      setActive(index);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    return () => el.removeEventListener("scroll", update);
  }, [track]);

  function go(i: number) {
    const el = track.current;
    const item = el?.children[i] as HTMLElement | undefined;
    if (!el || !item) return;
    el.scrollTo({ left: item.offsetLeft - el.offsetLeft - parseFloat(getComputedStyle(el).scrollPaddingLeft || "0"), behavior: "smooth" });
  }

  return (
    <div className="slider-dots" role="group" aria-label={label}>
      {Array.from({ length: count }, (_, i) => (
        <button key={i} type="button" aria-label={`Go to ${i + 1} of ${count}`} aria-current={i === active} onClick={() => go(i)} />
      ))}
    </div>
  );
}

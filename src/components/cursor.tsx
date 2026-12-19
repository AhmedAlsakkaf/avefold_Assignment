"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { Icon } from "@/components/ui/icon";

const FINE_POINTER = "(hover: hover) and (pointer: fine)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(FINE_POINTER);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", onChange);
  reduce.addEventListener("change", onChange);
  return () => {
    query.removeEventListener("change", onChange);
    reduce.removeEventListener("change", onChange);
  };
}

const getEnabled = () =>
  window.matchMedia(FINE_POINTER).matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const INTERACTIVE = "a, button, [role='button'], label, summary, [data-cursor]";
const TEXT = "input, textarea, [contenteditable='true']";

/**
 * A soft blend-mode dot that grows over interactive elements and turns into
 * a labelled disc over anything with `data-cursor-label`.
 */
export function Cursor() {
  const enabled = useSyncExternalStore(subscribe, getEnabled, () => false);
  const rootRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!enabled || !root) return;

    document.documentElement.classList.add("has-cursor");
    const target = { x: -100, y: -100 };
    const current = { x: -100, y: -100 };
    let frame = 0;
    let visible = false;

    const loop = () => {
      current.x += (target.x - current.x) * 0.2;
      current.y += (target.y - current.y) * 0.2;
      root.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`;
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      target.x = event.clientX;
      target.y = event.clientY;
      if (!visible) {
        visible = true;
        current.x = target.x;
        current.y = target.y;
        root.dataset.hidden = "false";
      }
    };

    const onOver = (event: PointerEvent) => {
      const el = event.target as Element | null;
      if (!el?.closest) return;
      if (el.closest(TEXT)) {
        root.dataset.state = "text";
        return;
      }
      const labelled = el.closest<HTMLElement>("[data-cursor-label]");
      if (labelled) {
        if (labelRef.current) labelRef.current.firstChild!.textContent = labelled.dataset.cursorLabel ?? "";
        root.dataset.state = "label";
        return;
      }
      root.dataset.state = el.closest(INTERACTIVE) ? "hover" : "default";
    };

    const onLeave = () => {
      visible = false;
      root.dataset.hidden = "true";
    };
    const onDown = () => (root.dataset.down = "true");
    const onUp = () => (root.dataset.down = "false");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("blur", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("blur", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={rootRef} className="cursor" data-state="default" data-hidden="true" aria-hidden="true">
      <span className="cursor-dot" />
      <span className="cursor-label">
        <span ref={labelRef}>
          <span>View</span>
          <Icon name="arrowUpRight" size={14} />
        </span>
      </span>
    </div>
  );
}

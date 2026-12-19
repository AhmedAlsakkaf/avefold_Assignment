"use client";

import { useInView } from "motion/react";
import { Fragment, useRef } from "react";

/** Renders copy where ==phrase== gets the primary marker highlight once it scrolls into view. */
export function Marked({ text }: { text: string }) {
  return (
    <>
      {text.split(/(==[^=]+==)/g).map((part, i) =>
        part.startsWith("==") && part.endsWith("==") ? <Mark key={i}>{part.slice(2, -2)}</Mark> : <Fragment key={i}>{part}</Fragment>,
      )}
    </>
  );
}

export function Mark({ children }: { children: string }) {
  const ref = useRef<HTMLElement>(null);
  const on = useInView(ref, { once: true, margin: "0px 0px -18% 0px" });
  return (
    <mark ref={ref} className="hl" data-on={on}>
      {children}
    </mark>
  );
}

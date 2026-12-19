"use client";

import { motion, useInView, type HTMLMotionProps } from "motion/react";
import { Fragment, useRef, type ElementType, type ReactNode } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

type SplitTextProps = {
  /** One string per line; each line breaks onto its own row. */
  lines: string[];
  as?: ElementType;
  className?: string;
  id?: string;
  delay?: number;
  stagger?: number;
  /** Animate on mount instead of when scrolled into view. */
  immediate?: boolean;
};

/** Words rise from a mask, line by line. Screen readers get the plain text. */
export function SplitText({ lines, as: Tag = "h2", className, id, delay = 0, stagger = 0.06, immediate = false }: SplitTextProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const show = immediate || inView;
  let index = 0;

  return (
    <Tag ref={ref} id={id} className={`split ${className ?? ""}`} aria-label={lines.join(" ")}>
      {lines.map((line, lineIndex) => (
        <span className="split-line" key={lineIndex} aria-hidden="true">
          {line.split(" ").map((word, wordIndex, words) => {
            const i = index++;
            return (
              <Fragment key={wordIndex}>
                <span className="split-word">
                  <motion.span
                    initial={{ y: "108%" }}
                    animate={show ? { y: "0%" } : { y: "108%" }}
                    transition={{ duration: 1.1, ease: EASE, delay: delay + i * stagger }}
                  >
                    {word}
                  </motion.span>
                </span>
                {wordIndex < words.length - 1 ? " " : null}
              </Fragment>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}

type RevealProps = HTMLMotionProps<"div"> & {
  children: ReactNode;
  delay?: number;
  y?: number;
  amount?: number;
};

/** Fade + rise when the block scrolls into view. */
export function Reveal({ children, delay = 0, y = 28, amount = 0.25, ...rest }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 1, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export { EASE };

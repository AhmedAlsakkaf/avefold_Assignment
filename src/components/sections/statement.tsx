"use client";

import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Icon, type IconName } from "@/components/ui/icon";

type PillKind = "face" | "shots" | "process" | "rock";
type Token = { type: "word"; text: string } | { type: "pill"; kind: PillKind };

const SCRIPT: (string | PillKind)[] = [
  "So basically",
  "face",
  "I’m a software engineer who turns your",
  "shots",
  "business ideas into a real solution.",
  "process",
  "I understand the requirements, and from there I do",
  "rock",
  "what I do best.",
];

const PILLS: PillKind[] = ["face", "shots", "process", "rock"];

const TOKENS: Token[] = SCRIPT.flatMap((part): Token[] =>
  (PILLS as string[]).includes(part)
    ? [{ type: "pill", kind: part as PillKind }]
    : part.split(" ").map((text) => ({ type: "word", text })),
);

const PLAIN_TEXT = SCRIPT.filter((part) => !(PILLS as string[]).includes(part)).join(" ");

export function Statement() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const total = TOKENS.length;

  return (
    <section ref={ref} className="statement" id="intro" aria-label="Introduction">
      <div className="statement-sticky">
        <div className="container">
          <p className="statement-text" aria-label={PLAIN_TEXT}>
            {TOKENS.map((token, i) => {
              // Spread the reading across 5%–85% of the section's scroll.
              const start = 0.05 + (i / total) * 0.8;
              const end = start + 0.8 / total + 0.02;
              return token.type === "word" ? (
                <Word key={i} progress={scrollYProgress} range={[start, end]}>
                  {token.text}
                </Word>
              ) : (
                <Pill key={i} kind={token.kind} progress={scrollYProgress} range={[start - 0.02, end + 0.02]} />
              );
            })}
          </p>
        </div>
      </div>
    </section>
  );
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <>
      <motion.span className="statement-word" style={{ opacity }} aria-hidden="true">
        {children}
      </motion.span>{" "}
    </>
  );
}

function Pill({ kind, progress, range }: { kind: PillKind; progress: MotionValue<number>; range: [number, number] }) {
  const width = useTransform(progress, range, ["0em", "2.3em"]);
  const scale = useTransform(progress, range, [0.4, 1]);
  const opacity = useTransform(progress, range, [0, 1]);

  return (
    <>
      <motion.span className={`pill pill--${kind}`} style={{ width, opacity }} aria-hidden="true">
        <motion.span className="pill-inner" style={{ scale }}>
          {kind === "face" ? <Image src="/avatars/wink.webp" alt="" width={120} height={171} /> : null}
          {kind === "rock" ? <Image src="/avatars/rock.webp" alt="" width={160} height={174} /> : null}
          {kind === "shots" ? <ShotCycle /> : null}
          {kind === "process" ? <ProcessCycle /> : null}
        </motion.span>
      </motion.span>{" "}
    </>
  );
}

function useTicker(length: number, interval: number) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % length), interval);
    return () => window.clearInterval(id);
  }, [length, interval]);
  return index;
}

const SHOTS = ["neptune", "quvo", "jumanah", "codeswift"];

function ShotCycle() {
  const index = useTicker(SHOTS.length, 1600);
  return (
    <AnimatePresence initial={false}>
      <motion.span
        key={SHOTS[index]}
        style={{ position: "absolute", inset: 0 }}
        initial={{ opacity: 0, scale: 1.15 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <Image src={`/work/${SHOTS[index]}-d.webp`} alt="" fill sizes="160px" />
      </motion.span>
    </AnimatePresence>
  );
}

const STEPS: IconName[] = ["search", "penTool", "code", "rocket"];

function ProcessCycle() {
  const index = useTicker(STEPS.length, 1200);
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span
        key={STEPS[index]}
        style={{ display: "grid" }}
        initial={{ y: "120%", opacity: 0 }}
        animate={{ y: "0%", opacity: 1 }}
        exit={{ y: "-120%", opacity: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      >
        <Icon name={STEPS[index]} />
      </motion.span>
    </AnimatePresence>
  );
}

"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { heroSteps } from "@/lib/content";
import { EASE, SplitText } from "@/components/ui/reveal";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);
  const avatarY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="hero" id="top" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <motion.div className="hero-title" style={{ y: titleY, opacity: fade }}>
          <SplitText as="h1" id="hero-title" className="display" lines={["Hey AveFold", "team!"]} immediate delay={0.15} stagger={0.09} />
        </motion.div>

        <motion.div className="hero-visual" style={{ y: avatarY }}>
          <motion.div
            className="hero-visual-glow"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.6, ease: EASE, delay: 0.2 }}
          />
          <motion.div
            style={{ height: "100%", display: "flex", alignItems: "flex-end" }}
            initial={{ opacity: 0, y: 90 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, ease: EASE, delay: 0.3 }}
          >
            <Image
              className="hero-avatar"
              src="/avatars/ok.webp"
              alt="Ahmed’s avatar smiling and making an OK sign"
              width={530}
              height={631}
              priority
              sizes="(max-width: 960px) 80vw, 40vw"
            />
          </motion.div>
          <motion.p
            className="hero-bubble"
            initial={{ opacity: 0, scale: 0.4, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: "spring", bounce: 0.45, duration: 0.9, delay: 1.25 }}
          >
            Hi there!
          </motion.p>
        </motion.div>

        <motion.div className="hero-intro" style={{ opacity: fade }}>
          <motion.p
            className="hero-name"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.7 }}
          >
            I’m Ahmed
          </motion.p>
          <ul className="hero-steps">
            {heroSteps.map((step, i) => (
              <motion.li
                key={step}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, ease: EASE, delay: 0.85 + i * 0.09 }}
              >
                {step}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { whyAveFold } from "@/lib/content";
import { Reveal, SplitText } from "@/components/ui/reveal";

export function Why() {
  const panelRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: panelRef, offset: ["start end", "end start"] });
  const avatarY = useTransform(scrollYProgress, [0, 1], ["18%", "-4%"]);
  const ringScale = useTransform(scrollYProgress, [0, 1], [0.85, 1.15]);

  const [before, after] = whyAveFold.highlight.split("Neptune");

  return (
    <section className="section why" id="why" aria-labelledby="why-title">
      <div className="container">
        <SplitText id="why-title" className="h2" lines={["Why AveFold?"]} />

        <Reveal delay={0.1}>
          <p className="lead why-lead">{whyAveFold.lead}</p>
        </Reveal>

        <div className="why-grid">
          <Reveal y={60}>
            <figure className="why-panel" ref={panelRef}>
              <motion.span className="why-panel-rings" style={{ scale: ringScale }} aria-hidden="true" />
              <motion.span style={{ position: "absolute", inset: 0, y: avatarY }}>
                <Image src="/avatars/ready.webp" alt="Ahmed’s avatar with fists up, ready to work" width={572} height={720} sizes="(max-width: 960px) 70vw, 34vw" />
              </motion.span>
            </figure>
          </Reveal>

          <div className="why-stories">
            <Reveal>
              <p className="body-lg">{whyAveFold.ownership}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="body-lg why-highlight">
                {before}
                <a href="#work">Neptune</a>
                {after}
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal>
          <p className="lead why-story">
            {whyAveFold.story.map((part, i) => (part.strong ? <strong key={i}>{part.text}</strong> : <span key={i}>{part.text}</span>))}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

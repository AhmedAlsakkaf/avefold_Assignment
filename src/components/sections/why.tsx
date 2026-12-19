"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { whyAveFold } from "@/lib/content";
import { EASE, Reveal, SplitText } from "@/components/ui/reveal";
import { Marked } from "@/components/ui/marked";
import { SliderDots } from "@/components/ui/slider-dots";

export function Why() {
  const panelRef = useRef<HTMLElement>(null);
  const reasonsRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: panelRef, offset: ["start end", "end start"] });
  const avatarY = useTransform(scrollYProgress, [0, 1], ["14%", "-2%"]);

  return (
    <section className="section why" id="why" aria-labelledby="why-title">
      <div className="container">
        <SplitText id="why-title" className="h2" lines={["Why AveFold?"]} />

        <Reveal delay={0.1}>
          <p className="lead why-lead">
            <Marked text={whyAveFold.lead} />
          </p>
        </Reveal>

        <div className="why-grid">
          <div className="why-aside">
            <Reveal y={60}>
              <figure className="why-panel" ref={panelRef}>
                <motion.span style={{ position: "absolute", inset: 0, y: avatarY }}>
                  <Image
                    src="/avatars/ready.webp"
                    alt="Ahmed’s avatar with fists up, ready to work"
                    width={572}
                    height={720}
                    sizes="(max-width: 960px) 70vw, 34vw"
                  />
                </motion.span>
              </figure>
            </Reveal>
          </div>

          <ol className="reasons slider" ref={reasonsRef}>
            {whyAveFold.reasons.map((reason, i) => (
              <motion.li
                key={reason.title}
                className="reason"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 1, ease: EASE, delay: 0.04 * i }}
              >
                <span className="reason-index">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="reason-title">{reason.duty}</h3>
                  <p className="reason-body">
                    <Marked text={reason.body} />
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
          <SliderDots track={reasonsRef} count={whyAveFold.reasons.length} label="Reasons" />
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, type CSSProperties } from "react";
import { projects, site, type Project } from "@/lib/content";
import { Icon } from "@/components/ui/icon";
import { Reveal, SplitText } from "@/components/ui/reveal";

export function Work() {
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ["start start", "end end"] });

  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="container">
        <div className="section-head">
          <SplitText id="work-title" className="h2" lines={["Selected work"]} />
          <Reveal delay={0.2}>
            <a className="link-arrow" href={`${site.portfolio}/work`} target="_blank" rel="noreferrer">
              All 15 projects <Icon name="arrowUpRight" size={18} />
            </a>
          </Reveal>
        </div>

        <div className="work-stack" ref={stackRef}>
          {projects.map((project, i) => (
            <WorkCard key={project.slug} project={project} index={i} total={projects.length} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}

function WorkCard({ project, index, total, progress }: { project: Project; index: number; total: number; progress: MotionValue<number> }) {
  // As later cards slide over, earlier ones recede a little.
  const start = index / total;
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - index - 1) * 0.035]);
  const phoneY = useTransform(progress, [Math.max(0, start - 0.2), start + 0.2], [60, -10]);

  return (
    <article
      className="work-card"
      style={{ "--stack-offset": `${index * 14}px`, "--tint": project.tint } as CSSProperties}
      aria-labelledby={`work-${project.slug}`}
    >
      <motion.div className="work-card-inner" style={{ scale }}>
        <div className="work-info">
          <div>
            <span className="work-index">{String(index + 1).padStart(2, "0")}</span>
            <h3 className="work-title" id={`work-${project.slug}`}>
              {project.name}
            </h3>
            <p className="work-desc">{project.summary}</p>
          </div>
          <div className="work-foot">
            <dl className="work-meta">
              <div>
                <dt>Role</dt>
                <dd>{project.role}</dd>
              </div>
              <div>
                <dt>Year</dt>
                <dd>{project.year}</dd>
              </div>
            </dl>
            <a className="link-arrow" href={project.url} target="_blank" rel="noreferrer">
              Visit {project.domain} <Icon name="arrowUpRight" size={18} />
            </a>
          </div>
        </div>

        <a
          className="work-visual"
          href={project.url}
          target="_blank"
          rel="noreferrer"
          data-cursor-label="Visit"
          aria-label={`Open ${project.name} live site`}
          tabIndex={-1}
        >
          <div className="browser">
            <div className="browser-bar">
              <span className="browser-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="browser-url">{project.domain}</span>
              <span />
            </div>
            <div className="browser-shot">
              <Image
                src={`/work/${project.slug}-d.webp`}
                alt={`${project.name} website on desktop`}
                fill
                sizes="(max-width: 960px) 92vw, 52vw"
              />
            </div>
          </div>
          <motion.div className="phone-wrap" style={{ y: phoneY }}>
            <div className="phone">
              <div className="phone-screen">
                <span className="phone-island" />
                <Image src={`/work/${project.slug}-m.webp`} alt={`${project.name} website on mobile`} fill sizes="(max-width: 960px) 26vw, 14vw" />
              </div>
            </div>
          </motion.div>
        </a>
      </motion.div>
    </article>
  );
}

"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useRef, type CSSProperties } from "react";
import { projects, site, type Project } from "@/lib/content";
import { Icon } from "@/components/ui/icon";
import { EASE, Reveal, SplitText } from "@/components/ui/reveal";
import { SliderDots } from "@/components/ui/slider-dots";

export function Work() {
  const trackRef = useRef<HTMLDivElement>(null);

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

        <div className="work-grid slider" ref={trackRef}>
          {projects.map((project, i) => (
            <WorkCard key={project.slug} project={project} index={i} />
          ))}
        </div>
        <SliderDots track={trackRef} count={projects.length} label="Projects" />
      </div>
    </section>
  );
}

function WorkCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      className="work-card"
      style={{ "--tint": project.tint } as CSSProperties}
      aria-labelledby={`work-${project.slug}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1, ease: EASE, delay: index === 0 ? 0 : ((index - 1) % 2) * 0.08 }}
    >
      <a className="work-visual" href={project.url} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
        <div className="browser">
          <div className="browser-bar">
            <span className="browser-dots">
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
              alt=""
              fill
              sizes={index === 0 ? "(max-width: 960px) 84vw, 92vw" : "(max-width: 960px) 84vw, 46vw"}
            />
          </div>
        </div>
      </a>

      <div className="work-body">
        <div className="work-row">
          <h3 className="work-title" id={`work-${project.slug}`}>
            {project.name}
          </h3>
          <span className="work-year">{project.year}</span>
        </div>
        <p className="work-desc">{project.summary}</p>
        <div className="work-foot">
          <span className="work-role">{project.role}</span>
          <a className="link-arrow" href={project.url} target="_blank" rel="noreferrer">
            {project.domain} <Icon name="arrowUpRight" size={16} />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

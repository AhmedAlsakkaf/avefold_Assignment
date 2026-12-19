"use client";

import Image from "next/image";
import { animate, motion, useInView } from "motion/react";
import { useEffect, useRef } from "react";
import { education, experience, quvoStory, site, stats, toolkit } from "@/lib/content";
import { Icon } from "@/components/ui/icon";
import { EASE, Reveal, SplitText } from "@/components/ui/reveal";
import { Mark, Marked } from "@/components/ui/marked";

export function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="container about-grid">
        <div className="about-aside">
          <SplitText id="about-title" className="h2" lines={["About me"]} />
          <Reveal y={40}>
            <figure className="avatar-card about-portrait">
              <Image src="/avatars/rock.webp" alt="Ahmed’s avatar throwing rock-on hands" width={567} height={618} sizes="(max-width: 960px) 40vw, 420px" />
            </figure>
          </Reveal>
        </div>

        <div className="about-main">
          <Reveal>
            <p className="lead">
              Software engineer by profession, designer by nature. Most projects need a designer, a developer and someone who can work out
              what’s really going wrong. <Mark>I’m all three.</Mark>
            </p>
          </Reveal>

          <ul className="stats">
            {stats.map((stat, i) => (
              <motion.li
                key={stat.label}
                className="stat"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 1, ease: EASE, delay: (i % 2) * 0.08 }}
              >
                <span className="stat-value">
                  <CountUp value={stat.value} />
                  {stat.suffix ? <sup>{stat.suffix}</sup> : null}
                </span>
                <span className="stat-label">{stat.label}</span>
              </motion.li>
            ))}
          </ul>

          <Reveal>
            <h3 className="block-title">Experience</h3>
            <ol className="resume-list">
              {experience.map((item) => (
                <li className="resume-row" key={item.company}>
                  <span className="resume-role">
                    {item.role}
                    <span>{item.company}</span>
                  </span>
                  <span className="resume-type">{item.type}</span>
                  <span className="resume-period">{item.period}</span>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal>
            <h3 className="block-title">Education</h3>
            <div className="resume-list">
              <div className="resume-row">
                <span className="resume-role">
                  {education.degree}
                  <span>{education.school}</span>
                </span>
                <span className="resume-type">Islamabad</span>
                <span className="resume-period">{education.period}</span>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <h3 className="block-title">Toolkit</h3>
            <dl className="toolkit">
              {toolkit.map((row) => (
                <div key={row.area}>
                  <dt>{row.area}</dt>
                  <dd>{row.items}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <div className="founder">
            <Reveal>
              <h3 className="block-title">Founder</h3>
              <p className="lead">
                I co-founded{" "}
                <a href="https://quvoprep.com" target="_blank" rel="noreferrer">
                  Quvo
                </a>
                {quvoStory.lead.replace("I co-founded Quvo", "")}
              </p>
            </Reveal>
            {quvoStory.body.map((paragraph, i) => (
              <Reveal key={i} delay={0.05 * i}>
                <p className="body-lg">
                  <Marked text={paragraph} />
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <blockquote className="about-quote">{quvoStory.quote}</blockquote>
          </Reveal>

          <Reveal>
            <a className="btn btn--outline" href={site.cv} target="_blank" rel="noreferrer">
              Download CV <Icon name="download" size={18} />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });

  // Start from zero on the client (the section is below the fold by then).
  useEffect(() => {
    const node = ref.current;
    if (node && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) node.textContent = "0";
  }, []);

  useEffect(() => {
    const node = ref.current;
    if (!inView || !node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.textContent = String(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => (node.textContent = String(Math.round(latest))),
    });
    return () => controls.stop();
  }, [inView, value]);

  // Server-render the real number so it reads correctly without JS.
  return <span ref={ref}>{value}</span>;
}

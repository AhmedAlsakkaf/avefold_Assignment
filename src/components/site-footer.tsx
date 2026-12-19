"use client";

import { useEffect, useState } from "react";
import { site, socials } from "@/lib/content";
import { Icon } from "@/components/ui/icon";
import { scrollToTarget } from "@/components/providers/smooth-scroll";
import { Reveal } from "@/components/ui/reveal";

function LocalTime() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: site.timeZone });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span>
      {site.city} {time ? <span style={{ fontVariantNumeric: "tabular-nums" }}>{time}</span> : null}
    </span>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <Reveal>
            <p className="lead">Thanks for scrolling this far. I’d love to build something good with you.</p>
            <a className="footer-mail" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="social-row">
              {socials.map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noreferrer" aria-label={social.label}>
                  <Icon name={social.icon} size={20} />
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        <p className="footer-wordmark" aria-hidden="true">
          Ahmed Alsakkaf
        </p>

        <div className="footer-bottom">
          <span>© 2026 {site.name}</span>
          <LocalTime />
          <button type="button" onClick={() => scrollToTarget(0)}>
            Back to top <Icon name="arrowUp" size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}

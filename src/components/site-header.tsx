"use client";

import Image from "next/image";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState, type MouseEvent } from "react";
import { navLinks, site, socials } from "@/lib/content";
import { Icon } from "@/components/ui/icon";
import { ThemeToggle } from "@/components/theme-toggle";
import { scrollToTarget, useLenis } from "@/components/providers/smooth-scroll";
import { EASE } from "@/components/ui/reveal";

const SECTION_IDS = ["work", "why", "about", "ask", "contact"];

export function SiteHeader() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const lenis = useLenis();

  useMotionValueEvent(scrollY, "change", (value) => setScrolled(value > 80));

  // Which section sits in the middle of the viewport.
  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
          else if (entry.target.id === "work" && entry.boundingClientRect.top > 0) setActive(null);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Lock scrolling and wire Escape while the mobile menu is open.
  useEffect(() => {
    if (!menuOpen) return;
    lenis?.stop();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen, lenis]);

  function goTo(event: MouseEvent<HTMLAnchorElement>, hash: string) {
    event.preventDefault();
    event.stopPropagation();
    setMenuOpen(false);
    // Wait a frame so the menu's scroll lock is released first.
    requestAnimationFrame(() => scrollToTarget(hash));
    history.replaceState(null, "", hash === "#top" ? location.pathname : hash);
  }

  const indicator = hovered ?? active;

  return (
    <header className="site-header" data-scrolled={scrolled || menuOpen}>
      <div className="header-inner container">
        <a className="brand" href="#top" onClick={(event) => goTo(event, "#top")} aria-label={`${site.name}, back to top`}>
          <span className="brand-avatar">
            <Image src="/avatars/wink.webp" alt="" width={68} height={97} priority />
          </span>
          <span className="brand-text">
            <span className="brand-name">{site.name}</span>
            <span className="brand-role">{site.role}</span>
          </span>
        </a>

        <nav className="nav-pill glass" aria-label="Sections" onMouseLeave={() => setHovered(null)}>
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="nav-link"
              data-active={active === link.id}
              aria-current={active === link.id ? "location" : undefined}
              onMouseEnter={() => setHovered(link.id)}
              onFocus={() => setHovered(link.id)}
              onBlur={() => setHovered(null)}
              onClick={(event) => goTo(event, `#${link.id}`)}
            >
              {indicator === link.id ? (
                <motion.span layoutId="nav-indicator" className="nav-indicator" transition={{ type: "spring", bounce: 0.18, duration: 0.55 }} />
              ) : null}
              <span>{link.label}</span>
            </a>
          ))}
        </nav>

        <div className="header-actions glass">
          <ThemeToggle />
          <a href="#contact" className="btn btn--ink btn--sm header-cta" onClick={(event) => goTo(event, "#contact")}>
            Let’s talk
          </a>
          <button
            type="button"
            className="icon-btn menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? "close" : "menu"}
                style={{ display: "grid" }}
                initial={{ opacity: 0, rotate: -45 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 45 }}
                transition={{ duration: 0.25 }}
              >
                <Icon name={menuOpen ? "close" : "menu"} size={22} />
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
          >
            <nav aria-label="Mobile">
              {[...navLinks, { id: "contact", label: "Contact" }].map((link, i) => (
                <a key={link.id} href={`#${link.id}`} onClick={(event) => goTo(event, `#${link.id}`)}>
                  <motion.span
                    initial={{ y: "100%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "100%" }}
                    transition={{ duration: 0.8, ease: EASE, delay: 0.18 + i * 0.05 }}
                  >
                    {link.label}
                  </motion.span>
                </a>
              ))}
            </nav>
            <motion.div
              className="mobile-menu-foot"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.45 }}
            >
              <a className="mail" href={`mailto:${site.email}`}>
                {site.email}
              </a>
              <div className="social-row">
                {socials.map((social) => (
                  <a key={social.label} href={social.href} target="_blank" rel="noreferrer" aria-label={social.label}>
                    <Icon name={social.icon} size={20} />
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

"use client";

import { useEffect, useSyncExternalStore } from "react";
import { About } from "@/components/sections/about";
import { AboutProfile } from "@/components/sections/about-profile";
import { Chatbot } from "@/components/sections/chatbot";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { WhyAveFold } from "@/components/sections/why-avefold";
import { SelectedWork } from "@/components/sections/selected-work";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

type Theme = "light" | "dark";

const THEME_KEY = "avefold-theme";

function subscribeToTheme(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener("avefold-theme-change", onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener("avefold-theme-change", onChange);
  };
}

function getThemeSnapshot(): Theme {
  return window.localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light";
}

function getServerThemeSnapshot(): Theme {
  return "light";
}

export default function Home() {
  const theme = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, getServerThemeSnapshot);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const sections = document.querySelectorAll<HTMLElement>(".scroll-reveal");
    const observer = new IntersectionObserver((entries, activeObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          activeObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });

    document.documentElement.classList.add("has-scroll-motion");
    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("has-scroll-motion");
    };
  }, []);

  function toggleTheme() {
    const nextTheme = theme === "light" ? "dark" : "light";
    window.localStorage.setItem(THEME_KEY, nextTheme);
    window.dispatchEvent(new Event("avefold-theme-change"));
  }

  return (
    <div className={`site-shell theme-${theme}`}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader theme={theme} onToggleTheme={toggleTheme} />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <SelectedWork />
        <About />
        <WhyAveFold />
        <AboutProfile />
        <Chatbot />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}

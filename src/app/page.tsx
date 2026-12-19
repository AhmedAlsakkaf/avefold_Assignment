"use client";

import { useEffect, useState } from "react";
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

export default function Home() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("avefold-theme");
    if (savedTheme === "light" || savedTheme === "dark") setTheme(savedTheme);
  }, []);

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
    setTheme(nextTheme);
    window.localStorage.setItem("avefold-theme", nextTheme);
  }

  return (
    <div className={`site-shell theme-${theme}`}>
      <SiteHeader theme={theme} onToggleTheme={toggleTheme} />
      <main>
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

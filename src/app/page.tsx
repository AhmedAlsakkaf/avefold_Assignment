"use client";

import { useEffect, useState } from "react";
import { About } from "@/components/sections/about";
import { AboutProfile } from "@/components/sections/about-profile";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { WhyAveFold } from "@/components/sections/why-avefold";
import { SelectedWork } from "@/components/sections/selected-work";
import { SiteHeader } from "@/components/site-header";

type Theme = "light" | "dark";

export default function Home() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("avefold-theme");
    if (savedTheme === "light" || savedTheme === "dark") setTheme(savedTheme);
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
        <Contact />
      </main>
      <footer className="site-footer page-gutter">
        <span>Thoughtfully made, with room to grow.</span>
        <a href="#top" aria-label="Back to top">Back to top <span aria-hidden="true">↑</span></a>
        <span>© {new Date().getFullYear()} · Portfolio</span>
      </footer>
    </div>
  );
}

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Hero } from "@/components/sections/hero";
import { Statement } from "@/components/sections/statement";
import { Work } from "@/components/sections/work";
import { Why } from "@/components/sections/why";
import { About } from "@/components/sections/about";
import { Ask } from "@/components/sections/ask";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#work">
        Skip to content
      </a>
      <SiteHeader />
      <main>
        <Hero />
        <Statement />
        <Work />
        <Why />
        <About />
        <Ask />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}

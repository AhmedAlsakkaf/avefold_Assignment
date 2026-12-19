import Image from "next/image";

export function Hero() {
  return (
    <section className="hero page-gutter section-frame" aria-labelledby="hero-title">
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-line" /> INDEPENDENT CREATIVE · PORTFOLIO 2026</div>
        <h1 id="hero-title">Making digital feel <span>more human.</span></h1>
        <p className="hero-intro">A considered collection of work, ideas, and the details in between. Built with curiosity, care, and a clear point of view.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">Explore selected work <ArrowIcon /></a>
          <a className="text-link" href="#about">A little about me <span aria-hidden="true">↗</span></a>
        </div>
        <div className="hero-meta"><span>Currently focused on</span><strong>Thoughtful digital experiences</strong></div>
      </div>
      <div className="hero-visual" aria-label="Portrait illustration">
        <div className="portrait-backdrop" />
        <div className="portrait-note"><span className="note-index">01 / 04</span><span>A work in progress,<br />in the best way.</span></div>
        <Image className="hero-avatar" src="/images/avatar-wave.png" alt="Illustrated portrait" width={720} height={720} priority />
        <div className="portrait-caption"><span className="caption-dot" /> A little bit of personality</div>
        <span className="hero-vertical-label" aria-hidden="true">AVAFOLD — SELECTED THOUGHTS & WORK</span>
      </div>
      <a href="#work" className="scroll-cue"><span className="scroll-line" /> SCROLL TO EXPLORE</a>
    </section>
  );
}

function ArrowIcon() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11m-5-5 5 5-5 5" /></svg>;
}

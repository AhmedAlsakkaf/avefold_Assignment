"use client";

type SiteHeaderProps = {
  theme: "light" | "dark";
  onToggleTheme: () => void;
};

export function SiteHeader({ theme, onToggleTheme }: SiteHeaderProps) {
  return (
    <header className="site-header page-gutter" id="top">
      <a className="wordmark" href="#top" aria-label="Portfolio home">
        <span className="wordmark-mark">A</span>
        <span>AVAFOLD<span className="wordmark-period">.</span></span>
      </a>
      <nav className="main-nav" aria-label="Main navigation">
        <a href="#work">Work</a>
        <a href="#profile">About</a>
        <a href="#why-avefold">Why AveFold</a>
        <a href="#chat">Chat</a>
        <a href="#contact">Contact</a>
      </nav>
      <div className="header-actions">
        <span className="availability"><span className="availability-dot" /> Open to opportunities</span>
        <button className="theme-toggle" type="button" onClick={onToggleTheme} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}>
          {theme === "light" ? <SunIcon /> : <MoonIcon />}
          <span>{theme === "light" ? "Light" : "Dark"}</span>
        </button>
      </div>
    </header>
  );
}

function SunIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.5" /><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></svg>;
}

function MoonIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.1 15.5A8.5 8.5 0 0 1 8.5 3.9 8.5 8.5 0 1 0 20.1 15.5Z" /></svg>;
}

import Image from "next/image";

export function Hero() {
  return (
    <section className="hero page-gutter section-frame" aria-labelledby="hero-title">
      <div className="hero-greeting">
        <Image className="greeting-avatar" src="/images/avatar-head.png" alt="" width={720} height={720} priority />
        <span>Hi There!</span>
      </div>
      <div className="hero-copy">
        <h1 id="hero-title">Hello, AveFold<br />team.</h1>
      </div>
      <div className="hero-visual" aria-label="Portrait illustration">
        <Image className="hero-avatar" src="/images/avatar-portrait.png" alt="Ahmed smiling and making an OK hand gesture" width={720} height={720} priority />
      </div>
      <div className="hero-profile">
        <p className="hero-name">I’m Ahmed</p>
        <ul className="hero-skills">
          <li>I understand requirements</li>
          <li>I design prototypes</li>
          <li>I develop the code</li>
          <li>I deploy and maintain</li>
        </ul>
      </div>
    </section>
  );
}

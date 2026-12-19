import Image from "next/image";

const principles = ["Curiosity before assumptions", "Clarity in every interaction", "Care in the details"];

export function About() {
  return (
    <section className="about-section page-gutter section-frame" id="about" aria-labelledby="about-title">
      <div className="about-image-wrap">
        <div className="about-image-paper"><Image src="/images/avatar-thoughtful.png" alt="Illustrated portrait, thinking" width={720} height={720} /></div>
        <span className="about-image-label">A NOTE FROM THE MAKER <span>↗</span></span>
      </div>
      <div className="about-copy">
        <div className="eyebrow"><span className="eyebrow-line" /> THE PERSON BEHIND THE PIXELS</div>
        <h2 id="about-title">A little context<br />goes a long way<span className="blue-period">.</span></h2>
        <p className="about-lead">I’m someone who cares about the why as much as the what.</p>
        <p className="about-body">This space is where the story comes together: what I’ve learned, what I’m good at, and the kind of work I want to put into the world. More personal details are on their way.</p>
        <div className="principles"><span className="principles-label">A FEW THINGS I VALUE</span>{principles.map((principle, index) => <div className="principle" key={principle}><span>0{index + 1}</span>{principle}<span className="principle-arrow">↗</span></div>)}</div>
        <a href="#contact" className="text-link about-link">Let’s get to know each other <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  );
}

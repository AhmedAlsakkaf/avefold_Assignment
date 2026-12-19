const resumeFacts = [
  { label: "DISCIPLINES", value: "UI/UX design · Full stack development" },
  { label: "EXPERIENCE", value: "Two companies · Remote collaboration" },
  { label: "EDUCATION", value: "Degree in Software Engineering" },
];

export function AboutProfile() {
  return (
    <section className="profile-section page-gutter section-frame scroll-reveal" id="profile" aria-labelledby="profile-title">
      <div className="profile-inner">
        <header className="profile-heading">
          <div>
            <p className="profile-eyebrow">A LITTLE ABOUT THE PERSON BEHIND THE WORK</p>
            <h2 id="profile-title">About Me<span>.</span></h2>
          </div>
          <p className="profile-summary">I’m Ahmed, a software engineer who moves comfortably between product design and full stack development. I like understanding the problem behind a brief and seeing an idea through to a useful product.</p>
        </header>

        <dl className="resume-facts">
          {resumeFacts.map((fact) => (
            <div className="resume-fact" key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>

        <article className="quvo-story" aria-labelledby="quvo-title">
          <div className="quvo-copy">
            <p className="profile-eyebrow">CO-FOUNDER · PRODUCT STORY</p>
            <h3 id="quvo-title">Quvo<span>.</span></h3>
            <p className="quvo-standfirst">A better way to prepare for TOEFL and IELTS, built from a problem I knew firsthand.</p>
            <p>While preparing for the TOEFL, I struggled to find practice material that felt useful and affordable. A friend and I co-founded Quvo to make test preparation more accessible. We worked in an agile way and built the full, scalable platform from the ground up.</p>
            <p>Quvo gives learners realistic practice and AI feedback on writing and speaking, so they can see what to improve before test day.</p>
            <a className="quvo-link" href="https://quvoprep.com" target="_blank" rel="noreferrer">Explore Quvo <span aria-hidden="true">↗</span></a>
          </div>

          <div className="quvo-product" aria-label="Quvo product preview">
            <div className="quvo-product-top"><span>QUVO / PRACTICE</span><span>BUILT FOR TEST DAY</span></div>
            <p className="quvo-product-title">Make every<br />practice count.</p>
            <div className="quvo-product-features">
              <div><span>01</span><span>WRITING</span><span>AI feedback</span></div>
              <div><span>02</span><span>SPEAKING</span><span>AI feedback</span></div>
            </div>
            <div className="quvo-product-bottom"><span>TOEFL · IELTS PREPARATION</span><span>QUVOPREP.COM</span></div>
          </div>
        </article>

        <p className="quvo-outcome"><span>BUILT FOR REAL LEARNERS</span> Quvo is live, with real users and subscribers. I’m proud to have turned a personal challenge into a product that helps students prepare with more confidence.</p>
      </div>
    </section>
  );
}

const workNotes = [
  { number: "01", title: "Neptune", type: "EHSS SYSTEM · CODESWIFT PRODUCT", detail: "UI/UX DESIGN", color: "work-swatch-blue", mark: "N", caption: "EHSS MANAGEMENT SYSTEM", href: "#why-avefold" },
  { number: "02", title: "Quvo", type: "TOEFL + IELTS PREPARATION", detail: "CO-FOUNDER · PRODUCT DEVELOPMENT", color: "work-swatch-sand", mark: "Q", caption: "ONLINE TEST PREP", href: "#profile" },
];

export function SelectedWork() {
  return (
    <section className="work-section page-gutter section-frame scroll-reveal" id="work" aria-labelledby="work-title">
      <div className="section-heading">
        <div><div className="eyebrow"><span className="eyebrow-line" /> A FEW THINGS I’VE MADE</div><h2 id="work-title">Selected work<span className="blue-period">.</span></h2></div>
        <p>Two products shaped by real needs: a better way to prepare for exams and a digital EHSS system.</p>
      </div>
      <div className="work-grid">
        {workNotes.map((item) => (
          <article className="work-card" key={item.number}>
            <a className="work-card-link" href={item.href}>
              <div className={`work-art ${item.color}`} aria-hidden="true">
                <span className="work-art-index">{item.number} — SELECTED WORK</span>
                <span className="work-art-mark">{item.mark}</span>
                <span className="work-art-caption">{item.caption}<br />{item.detail}</span>
                <span className="work-open">↗</span>
              </div>
              <div className="work-card-info"><div><span className="work-type">{item.type}</span><h3>{item.title}</h3></div><span className="work-number">{item.number}</span></div>
            </a>
          </article>
        ))}
      </div>
      <p className="work-note">Select a project to read its story, context, and my contribution.</p>
    </section>
  );
}

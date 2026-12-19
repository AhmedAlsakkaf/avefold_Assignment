const workNotes = [
  { number: "01", title: "A clearer way forward", type: "DIGITAL PRODUCT · CASE STUDY", color: "work-swatch-blue", mark: "01" },
  { number: "02", title: "Making the complex feel simple", type: "BRAND & EXPERIENCE · CASE STUDY", color: "work-swatch-sand", mark: "02" },
  { number: "03", title: "Small details, lasting impact", type: "EXPERIMENTS · IN PROGRESS", color: "work-swatch-ink", mark: "03" },
];

export function SelectedWork() {
  return (
    <section className="work-section page-gutter section-frame" id="work" aria-labelledby="work-title">
      <div className="section-heading">
        <div><div className="eyebrow"><span className="eyebrow-line" /> A FEW THINGS I’VE MADE</div><h2 id="work-title">Selected work<span className="blue-period">.</span></h2></div>
        <p>Good work starts with a good question. Here are a few places I’ve followed one.</p>
      </div>
      <div className="work-grid">
        {workNotes.map((item) => (
          <article className="work-card" key={item.number}>
            <div className={`work-art ${item.color}`}>
              <span className="work-art-index">{item.number} — SELECTED WORK</span>
              <span className="work-art-mark" aria-hidden="true">{item.mark}</span>
              <span className="work-art-caption">CASE STUDY<br />COMING INTO FOCUS</span>
              <span className="work-open" aria-hidden="true">↗</span>
            </div>
            <div className="work-card-info"><div><span className="work-type">{item.type}</span><h3>{item.title}</h3></div><span className="work-number">{item.number}</span></div>
          </article>
        ))}
      </div>
      <p className="work-note"><span className="note-star" aria-hidden="true">+</span> Case studies are being gathered. Check back soon for the full stories.</p>
    </section>
  );
}

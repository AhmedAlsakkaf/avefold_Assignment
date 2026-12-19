const fitPoints = ["The work", "The people", "The contribution"];

export function WhyAveFold() {
  return (
    <section className="fit-section page-gutter" id="why-avefold" aria-labelledby="fit-title">
      <div className="fit-inner">
        <div className="eyebrow"><span className="eyebrow-line" /> WHY AVEFOLD</div>
        <div className="fit-layout">
          <h2 id="fit-title">A good fit begins with shared intent<span>:</span></h2>
          <div className="fit-copy">
            <p>A thoughtful case for joining starts with the work AveFold is doing and the perspective I can bring to it. This is where those two sides meet.</p>
            <div className="fit-points">{fitPoints.map((point, index) => <div className="fit-point" key={point}><span>0{index + 1}</span>{point}<span aria-hidden="true">↗</span></div>)}</div>
            <span className="fit-note">The specific story will be added with the portfolio notes.</span>
          </div>
        </div>
      </div>
    </section>
  );
}

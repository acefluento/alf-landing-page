export function HeroSection() {
  return (
    <section className="city-hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="hero-location">Web design &amp; lead generation in Cleveland, Ohio</p>
        <h1 id="hero-title">
          Turn website visits<br />
          into <em className="growth-mark">new customers.
            <svg aria-hidden="true" viewBox="0 0 580 92" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
              <path className="growth-line" pathLength="1" d="M6 82 Q148 61 318 71 T495 60 L522 43 536 49 572 9" />
              <path className="growth-tip" pathLength="1" d="M545 11 L572 9 570 36" />
            </svg>
          </em>
        </h1>
        <p className="hero-summary">
          We build websites and automate follow-up for assisted living communities,
          churches, and local service businesses so every inquiry has a next step.
        </p>
        <div className="hero-actions">
          <a href="#book" className="btn-primary">
            Book a free strategy call
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 12h16m-7-7 7 7-7 7" />
            </svg>
          </a>
          <a href="#work" className="work-link">See our work <span aria-hidden="true">↓</span></a>
        </div>
      </div>
      <img className="skyline" src="/cleveland.svg" alt="" width="1600" height="360" />
    </section>
  )
}

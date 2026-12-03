export function About() {
  return (
    <section className="section" id="about">
      <div className="wrap">
        <header className="section-head">
          <p className="kicker">About</p>
          <h2>
            An engineer who likes the <span>physical system</span> behind the model.
          </h2>
        </header>
        <div className="about-grid">
          <div className="about-copy">
            <p>
              I am a third-year Electrical and Electronics Engineering student at
              Kalaignarkarunanidhi Institute of Technology, Coimbatore (2024–2028).
              My work sits where sensing, software, and models meet a real machine:
              batteries, industrial equipment, and planning tools for physical risk.
            </p>
            <p>
              Recent work includes an ESP32 battery monitor tied to a MATLAB digital
              twin, an AI planning platform for flood and landslide rehabilitation,
              and shop-floor maintenance during an EV manufacturing internship.
            </p>
            <ul className="about-points">
              <li>B.E. Electrical and Electronics Engineering, III year</li>
              <li>CGPA 8.10 through the fourth semester</li>
              <li>Based in Coimbatore, Tamil Nadu</li>
            </ul>
          </div>
          <article className="edu-card">
            <p className="eyebrow">Education</p>
            <h3>KIT — Kalaignarkarunanidhi Institute of Technology</h3>
            <p className="edu-place">Coimbatore</p>
            <p className="edu-degree">B.E. Electrical and Electronics Engineering</p>
            <div className="edu-meta">
              <span>Batch 2024 – 2028</span>
              <span>CGPA 8.10</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

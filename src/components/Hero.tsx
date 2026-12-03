import { profile, stats } from "../data"
import { Icon } from "../icons"
import { TorusField } from "./TorusField"

export function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-glow glow-left" aria-hidden="true" />
      <div className="hero-glow glow-right" aria-hidden="true" />
      <div className="arc" aria-hidden="true" />

      <div className="hero-grid">
        <div className="hero-copy">
          <p className="hello">&gt; Hello, I'm</p>
          <h1>
            <span className="name-row">
              <span>
                RAGESHWARAN <span className="accent">P.</span>
              </span>
              <span className="name-rule" aria-hidden="true" />
            </span>
          </h1>
          <p className="tagline">
            Engineering Ideas into
            <span> Intelligent Solutions.</span>
          </p>
          <p className="roles">
            EEE Student • AI &amp; Software Enthusiast • IoT &amp; Embedded Developer
          </p>
          <p className="lede">
            Building real-world, intelligent and high-impact systems at the
            intersection of AI, embedded technology and engineering.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#about">
              <Icon name="rocket" />
              Explore My Journey
              <Icon name="arrow" />
            </a>
            <a className="btn btn-ghost" href={profile.resume} download>
              <Icon name="download" />
              Download Resume
            </a>
          </div>
        </div>
        <TorusField />
      </div>

      <ul className="stats">
        {stats.map((item) => (
          <li key={item.label}>
            <Icon name={item.icon} />
            <span>
              <strong>{item.value}</strong>
              {item.label}
            </span>
          </li>
        ))}
      </ul>

      <a className="scroll-hint" href="#about">
        Scroll to Explore
        <span className="mouse" aria-hidden="true">
          <i />
        </span>
      </a>
      <div className="wave" aria-hidden="true" />
    </section>
  )
}

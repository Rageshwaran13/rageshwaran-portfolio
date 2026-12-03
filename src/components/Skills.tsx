import { skillGroups } from "../data"

export function Skills() {
  return (
    <section className="section" id="skills">
      <div className="wrap">
        <header className="section-head">
          <p className="kicker">Skills</p>
          <h2>
            Tools I use from <span>firmware to the model</span>.
          </h2>
        </header>
        <div className="skill-grid">
          {skillGroups.map((group) => (
            <article key={group.title} className="skill-card">
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

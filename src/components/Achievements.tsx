import { certificates, competitions, profile } from "../data"

export function Achievements() {
  return (
    <section className="section" id="achievements">
      <div className="wrap">
        <header className="section-head">
          <p className="kicker">Achievements</p>
          <h2>
            A paper, a CTF rank, and <span>the rooms I showed up in</span>.
          </h2>
        </header>

        <article className="paper">
          <p className="eyebrow">Research &amp; publication</p>
          <h3>
            A Cloud-Assisted Framework for Battery Fault Diagnosis and State
            Estimation via ThingSpeak IoT
          </h3>
          <p>
            IEEE International Conference on Circuit, Power and Computing
            Technologies (ICCPCT 2026). Third author, and first student author.
          </p>
          <a
            href="https://doi.org/10.1109/ICCPCT70290.2026.11654814"
            target="_blank"
            rel="noreferrer"
          >
            DOI 10.1109/ICCPCT70290.2026.11654814
          </a>
        </article>

        <div className="achieve-grid">
          <div>
            <h3>Hackathons &amp; competitions</h3>
            <ul className="comp-list">
              {competitions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <div className="cert-head">
              <h3>Certifications</h3>
              <a href={profile.certificates} target="_blank" rel="noreferrer">
                Certificate files
              </a>
            </div>
            <ul className="cert-list">
              {certificates.map((item) => (
                <li key={`${item.provider}-${item.name}`}>
                  <span>{item.provider}</span>
                  {item.name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

import { internships, projects } from "../data"

export function Experience() {
  return (
    <section className="section" id="experience">
      <div className="wrap">
        <header className="section-head">
          <p className="kicker">Experience</p>
          <h2>
            Shop floor, then <span>the systems I built</span> after it.
          </h2>
        </header>

        <ol className="timeline">
          {internships.map((job) => (
            <li key={job.role}>
              <div>
                <p className="eyebrow">{job.time}</p>
                <h3>{job.role}</h3>
                <p className="org">{job.org}</p>
                <p>{job.summary}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="project-grid">
          {projects.map((project) => (
            <article key={project.title} className="project-card">
              <div className="project-top">
                <p className="eyebrow">{project.eyebrow}</p>
                <span className={`status status-${project.status.toLowerCase()}`}>
                  {project.status}
                </span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <ul className="tags">
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              {project.href ? (
                <a href={project.href} target="_blank" rel="noreferrer">
                  {project.href.includes("doi.org") ? "Read the paper" : "View on GitHub"}
                </a>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

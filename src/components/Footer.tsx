import { profile } from "../data"

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <p>© {new Date().getFullYear()} Rageshwaran P. Engineering portfolio.</p>
        <a href="#home">Back to top</a>
        <a href={profile.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
      </div>
    </footer>
  )
}

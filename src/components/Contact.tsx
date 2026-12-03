import { profile } from "../data"
import { Icon } from "../icons"

const links = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: "mail" as const,
  },
  {
    label: "Phone",
    value: profile.phone,
    href: profile.phoneHref,
    icon: "phone" as const,
  },
  {
    label: "LinkedIn",
    value: "rageshwaran-p",
    href: profile.linkedin,
    icon: "linkedin" as const,
  },
  {
    label: "GitHub",
    value: "Rageshwaran13",
    href: profile.github,
    icon: "github" as const,
  },
]

export function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="wrap contact-grid">
        <header className="section-head">
          <p className="kicker">Contact</p>
          <h2>
            If the problem touches hardware <span>and software</span>, write.
          </h2>
          <p className="contact-location">
            <Icon name="pin" />
            {profile.location}
          </p>
        </header>
        <ul className="contact-list">
          {links.map((item) => (
            <li key={item.label}>
              <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                <span className="chip-icon">
                  <Icon name={item.icon} />
                </span>
                <span>
                  <small>{item.label}</small>
                  {item.value}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

import { useEffect, useState } from "react"
import { nav, profile } from "../data"
import { Icon } from "../icons"

export function Nav() {
  const [active, setActive] = useState("home")
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const nodes = nav
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => node !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) setActive(visible.target.id)
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.15, 0.4] },
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  return (
    <header className={scrolled ? "site-header is-scrolled" : "site-header"}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <a className="brand" href="#home" onClick={() => setOpen(false)}>
        <span className="mark">
          R<span>/</span>
        </span>
        <span className="brand-copy">
          <strong>RAGESHWARAN P.</strong>
          <small>Engineering Portfolio</small>
        </span>
      </a>

      <button
        className="menu-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen((value) => !value)}
      >
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        <span />
        <span />
        <span />
      </button>

      <nav id="site-nav" className={open ? "site-nav is-open" : "site-nav"}>
        {nav.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-current={active === item.id ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <a className="resume-link" href={profile.resume} download>
        <Icon name="download" />
        Resume
      </a>
    </header>
  )
}

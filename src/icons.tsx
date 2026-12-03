type IconName =
  | "cap"
  | "book"
  | "trophy"
  | "case"
  | "code"
  | "cpu"
  | "heart"
  | "chip"
  | "bolt"
  | "layers"
  | "download"
  | "arrow"
  | "rocket"
  | "mail"
  | "pin"
  | "github"
  | "linkedin"
  | "phone"

export function Icon({ name }: { name: IconName }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  }

  switch (name) {
    case "cap":
      return (
        <svg {...common}>
          <path d="M3 9.5 12 5l9 4.5-9 4.5L3 9.5z" />
          <path d="M7 12.2V16c1.6 1.4 3.2 2 5 2s3.4-.6 5-2v-3.8" />
        </svg>
      )
    case "book":
      return (
        <svg {...common}>
          <path d="M5 5.5h6.2A2.8 2.8 0 0 1 14 8.3V19a2.2 2.2 0 0 0-2.2-1.6H5z" />
          <path d="M19 5.5h-6.2A2.8 2.8 0 0 0 10 8.3V19a2.2 2.2 0 0 1 2.2-1.6H19z" />
        </svg>
      )
    case "trophy":
      return (
        <svg {...common}>
          <path d="M8 4h8v3.2a4 4 0 0 1-8 0z" />
          <path d="M8 6H5.5A2.5 2.5 0 0 0 8 10" />
          <path d="M16 6h2.5A2.5 2.5 0 0 1 16 10" />
          <path d="M12 12.2V16" />
          <path d="M9 19h6" />
          <path d="M10 16h4l.4 3H9.6z" />
        </svg>
      )
    case "case":
      return (
        <svg {...common}>
          <rect x="3" y="7" width="18" height="12" rx="2" />
          <path d="M9 7V5.8A1.8 1.8 0 0 1 10.8 4h2.4A1.8 1.8 0 0 1 15 5.8V7" />
          <path d="M3 12h18" />
        </svg>
      )
    case "code":
      return (
        <svg {...common}>
          <path d="m8 8-4 4 4 4" />
          <path d="m16 8 4 4-4 4" />
          <path d="m13 6-2 12" />
        </svg>
      )
    case "cpu":
      return (
        <svg {...common}>
          <rect x="7" y="7" width="10" height="10" rx="2" />
          <path d="M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3" />
        </svg>
      )
    case "heart":
      return (
        <svg {...common}>
          <path d="M12 19s-7-4.4-7-9a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 4.6-7 9-7 9z" />
        </svg>
      )
    case "chip":
      return (
        <svg {...common}>
          <rect x="6" y="6" width="12" height="12" rx="2" />
          <path d="M9 10h6M9 14h4" />
          <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" />
        </svg>
      )
    case "bolt":
      return (
        <svg {...common}>
          <path d="M13 3 5 14h7l-1 7 8-11h-7l1-7z" />
        </svg>
      )
    case "layers":
      return (
        <svg {...common}>
          <path d="m12 4 8 4-8 4-8-4 8-4z" />
          <path d="m4 12 8 4 8-4" />
          <path d="m4 16 8 4 8-4" />
        </svg>
      )
    case "download":
      return (
        <svg {...common}>
          <path d="M12 4v10" />
          <path d="m8 10 4 4 4-4" />
          <path d="M5 19h14" />
        </svg>
      )
    case "arrow":
      return (
        <svg {...common}>
          <path d="M5 12h14" />
          <path d="m13 6 6 6-6 6" />
        </svg>
      )
    case "rocket":
      return (
        <svg {...common}>
          <path d="M14 4c3 1 5 4.2 5 8-2.2.2-4.2 1.2-5.6 2.8L8 19l-.2-3.2" />
          <path d="M8 14 5 16.2 4 20l3.8-1L10 16" />
          <path d="M9 10.5a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8z" />
        </svg>
      )
    case "mail":
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m4 7 8 6 8-6" />
        </svg>
      )
    case "pin":
      return (
        <svg {...common}>
          <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" />
          <circle cx="12" cy="10" r="2.2" />
        </svg>
      )
    case "phone":
      return (
        <svg {...common}>
          <path d="M8 4h2.2l1.2 3.2-1.6 1a12 12 0 0 0 5.9 5.9l1-1.6L20 13.8V16a2 2 0 0 1-2.2 2A14.8 14.8 0 0 1 6 6.2 2 2 0 0 1 8 4z" />
        </svg>
      )
    case "github":
      return (
        <svg {...common}>
          <path d="M9 19c-4 1.2-4-2-5.5-2.4M15 19v-3.2a2.6 2.6 0 0 0-.7-2c2.3-.3 4.7-1.1 4.7-5a4 4 0 0 0-1.1-2.8 3.7 3.7 0 0 0-.1-2.7s-.9-.3-3 .1a10.4 10.4 0 0 0-5.6 0c-2.1-.4-3-.1-3-.1a3.7 3.7 0 0 0-.1 2.7A4 4 0 0 0 5 8.8c0 3.9 2.4 4.7 4.7 5a2.6 2.6 0 0 0-.7 2V19" />
        </svg>
      )
    case "linkedin":
      return (
        <svg {...common}>
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <path d="M8 11v5M8 8h.01M12 16v-5M12 13a2.2 2.2 0 0 1 4 0v3" />
        </svg>
      )
  }
}

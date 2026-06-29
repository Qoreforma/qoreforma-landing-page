import { Link } from "react-router-dom"
import { Github, Linkedin, Twitter, Mail } from "lucide-react"
import { HexMark } from "./ui.jsx"

const COLUMNS = [
  {
    title: "Company",
    links: [
      { label: "Home", to: "/" },
      { label: "Contact", to: "/contact" },
      { label: "Privacy", to: "/privacy" },
      { label: "Terms", to: "/terms" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Automation", to: "/#solutions" },
      { label: "Enterprise Software", to: "/#solutions" },
      { label: "Cloud", to: "/#solutions" },
      { label: "Digital Transformation", to: "/#solutions" },
      { label: "Systems Integration", to: "/#solutions" },
    ],
  },
  {
    title: "Products",
    links: [{ label: "WorkSuite", to: "/#products" }],
  },
]

const SOCIAL_LINKS = [
  { 
    icon: Mail, 
    label: "Email", 
    href: "mailto:hello@qoreforma.com",
    rel: "noopener noreferrer"
  },
  // Uncomment and add these when social profiles are ready
  // { 
  //   icon: Github, 
  //   label: "GitHub", 
  //   href: "https://github.com/qoreforma",
  //   rel: "noopener noreferrer"
  // },
  // { 
  //   icon: Linkedin, 
  //   label: "LinkedIn", 
  //   href: "https://linkedin.com/company/qoreforma",
  //   rel: "noopener noreferrer"
  // },
  // { 
  //   icon: Twitter, 
  //   label: "Twitter", 
  //   href: "https://twitter.com/qoreforma",
  //   rel: "noopener noreferrer"
  // },
]

export default function Footer() {
  return (
    <footer className="border-t border-line bg-bg">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2" aria-label="Qoreforma home">
              <HexMark />
              <span className="font-display text-lg font-bold tracking-tight">
                Qoreforma
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm text-muted">
              Engineered for Tomorrow. Technology-driven solutions for organizations
              that build forward.
            </p>
            
            {/* Social media links */}
            {SOCIAL_LINKS.length > 0 && (
              <div className="mt-5 flex gap-3">
                {SOCIAL_LINKS.map((link) => {
                  const Icon = link.icon
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      rel={link.rel}
                      aria-label={link.label}
                      className="flex h-9 w-9 items-center justify-center rounded-btn border border-line bg-bg-secondary/60 text-muted transition-colors hover:text-accent hover:border-accent"
                      title={link.label}
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  )
                })}
              </div>
            )}
          </div>

          {/* Link columns */}
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="font-display text-sm font-semibold text-content">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-muted transition-colors hover:text-accent-2"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-line pt-6">
          <p className="text-center text-xs text-muted sm:text-left">
            {"\u00A9"} 2025 Qoreforma Solution Limited. All rights reserved. | RC:
            [Registration Number]
          </p>
        </div>
      </div>
    </footer>
  )
}

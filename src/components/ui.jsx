import { Link } from "react-router-dom"
import { useReveal } from "../hooks/useReveal.js"

function cx(...classes) {
  return classes.filter(Boolean).join(" ")
}

/* Hexagon brand mark */
export function HexMark({ className = "h-7 w-7" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M16 2.5 28 9.5v13L16 29.5 4 22.5v-13L16 2.5Z"
        stroke="rgb(var(--accent-primary))"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M16 9 22 12.5v7L16 23l-6-3.5v-7L16 9Z"
        fill="rgb(var(--accent-primary) / 0.25)"
        stroke="rgb(var(--accent-secondary))"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const baseBtn =
  "inline-flex items-center justify-center gap-2 rounded-btn px-6 py-3 text-sm font-semibold transition-all duration-200 min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"

const variants = {
  primary:
    "bg-accent text-white shadow-glow hover:brightness-110 hover:shadow-glow-lg",
  ghost:
    "border border-line bg-transparent text-content hover:border-accent hover:text-accent",
  white: "bg-white text-[#0A2540] hover:bg-white/90",
}

export function Button({ as = "button", variant = "primary", className, children, ...props }) {
  const cls = cx(baseBtn, variants[variant], className)
  if (as === "link") {
    return (
      <Link className={cls} {...props}>
        {children}
      </Link>
    )
  }
  if (as === "a") {
    return (
      <a className={cls} {...props}>
        {children}
      </a>
    )
  }
  return (
    <button className={cls} {...props}>
      {children}
    </button>
  )
}

export function Eyebrow({ children, className }) {
  return (
    <span
      className={cx(
        "text-xs font-semibold uppercase tracking-[0.2em] text-accent-2",
        className,
      )}
    >
      {children}
    </span>
  )
}

export function Reveal({ children, className, delay = 0, as: Tag = "div" }) {
  const { ref, visible } = useReveal()
  return (
    <Tag
      ref={ref}
      className={cx("reveal", visible && "is-visible", className)}
      style={{ animationDelay: visible ? `${delay}ms` : undefined }}
    >
      {children}
    </Tag>
  )
}

export { cx }

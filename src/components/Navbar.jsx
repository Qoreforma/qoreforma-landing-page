import { useEffect, useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { Menu, X, ArrowRight } from "lucide-react"
import ThemeToggle from "./ThemeToggle.jsx"
import { Button, HexMark } from "./ui.jsx"

const NAV_LINKS = [
  { label: "Solutions", hash: "#solutions" },
  { label: "Products", hash: "#products" },
  { label: "Contact", to: "/contact" },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  const goToSection = (hash) => {
    setOpen(false)
    if (location.pathname !== "/") {
      navigate("/" + hash)
      return
    }
    const el = document.querySelector(hash)
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <>
      {/* Announcement bar */}
      <div className="w-full bg-accent text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-2 text-center text-xs font-medium sm:text-sm">
          <span className="hidden sm:inline">Now shipping:</span>
          <span className="font-semibold">Qoreforma WorkSuite</span>
          <span className="hidden md:inline">— Our enterprise management platform.</span>
          <button
            onClick={() => goToSection("#products")}
            className="inline-flex items-center gap-1 underline-offset-2 hover:underline"
          >
            Learn More <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <nav
        aria-label="Primary"
        className={`sticky top-0 z-50 border-b border-line transition-colors duration-300 ${
          scrolled ? "bg-bg/85 backdrop-blur-xl" : "bg-bg"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2" aria-label="Qoreforma home">
            <HexMark />
            <span className="font-display text-xl font-bold tracking-tight text-content">
              Qoreforma
            </span>
          </Link>

          {/* Center links */}
          <div className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((l) =>
              l.to ? (
                <Link
                  key={l.label}
                  to={l.to}
                  className="text-sm font-medium text-muted transition-colors hover:text-content"
                >
                  {l.label}
                </Link>
              ) : (
                <button
                  key={l.label}
                  onClick={() => goToSection(l.hash)}
                  className="text-sm font-medium text-muted transition-colors hover:text-content"
                >
                  {l.label}
                </button>
              ),
            )}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />
            <Button as="link" to="/contact" className="hidden px-5 py-2.5 sm:inline-flex">
              Get Started
            </Button>
            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-btn border border-line text-content md:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-[60] md:hidden">
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <div className="absolute right-0 top-0 flex h-full w-72 max-w-[80%] flex-col gap-2 border-l border-line bg-bg-secondary p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-display text-lg font-bold">Menu</span>
              <button
                type="button"
                className="flex h-11 w-11 items-center justify-center rounded-btn border border-line"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {NAV_LINKS.map((l) =>
              l.to ? (
                <Link
                  key={l.label}
                  to={l.to}
                  className="rounded-btn px-3 py-3 text-base font-medium text-content hover:bg-bg"
                >
                  {l.label}
                </Link>
              ) : (
                <button
                  key={l.label}
                  onClick={() => goToSection(l.hash)}
                  className="rounded-btn px-3 py-3 text-left text-base font-medium text-content hover:bg-bg"
                >
                  {l.label}
                </button>
              ),
            )}
            <Button as="link" to="/contact" className="mt-4 w-full">
              Get Started
            </Button>
          </div>
        </div>
      )}
    </>
  )
}

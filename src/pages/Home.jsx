import { useState } from "react"
import {
  Workflow,
  Building2,
  Cloud,
  RefreshCw,
  Package,
  Link2,
  ShieldCheck,
  Globe2,
  KeyRound,
  ArrowRight,
} from "lucide-react"
import Seo from "../components/Seo.jsx"
import NodeNetwork from "../components/NodeNetwork.jsx"
import { Button, Eyebrow, Reveal } from "../components/ui.jsx"

const SERVICES = [
  {
    icon: Workflow,
    title: "Automation Systems",
    desc: "We design and deploy intelligent automation that eliminates bottlenecks and scales your operations without scaling your headcount.",
  },
  {
    icon: Building2,
    title: "Enterprise Software",
    desc: "Custom-built enterprise platforms that integrate with your existing stack and grow with your organisation's complexity.",
  },
  {
    icon: Cloud,
    title: "Cloud Platforms",
    desc: "Secure, scalable cloud infrastructure and SaaS deployments — architected for performance and built for compliance.",
  },
  {
    icon: RefreshCw,
    title: "Digital Transformation",
    desc: "End-to-end transformation consulting and execution — from legacy migration to full-stack modernisation.",
  },
  {
    icon: Package,
    title: "Proprietary Products",
    desc: "We ship our own management software solutions. Production-ready tools available for teams of any size.",
  },
  {
    icon: Link2,
    title: "Systems Integration",
    desc: "We connect disparate tools, platforms, and workflows into unified systems that actually work together.",
  },
]

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "Precision Engineering",
    desc: "Every system we build is architected for reliability, performance, and long-term maintainability.",
  },
  {
    icon: Globe2,
    title: "Africa-First, World-Class",
    desc: "Built in Nigeria, engineered to global standards. We understand the local market and the global opportunity.",
  },
  {
    icon: KeyRound,
    title: "Full Ownership",
    desc: "No vendor lock-in. Your IP stays yours. We build, you own.",
  },
]

const ORG_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Qoreforma Solution Limited",
  url: "https://qoreforma.com",
  description:
    "Technology-driven solutions — automation systems, enterprise software, cloud-based platforms, digital transformation services, and proprietary management software products.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lagos",
    addressCountry: "NG",
  },
}

export default function Home() {
  return (
    <>
      <Seo
        title="Qoreforma Solution Limited — Engineered for Tomorrow"
        description="Qoreforma delivers automation, enterprise software, and cloud platforms engineered for scale. From digital transformation to proprietary SaaS — we build what moves organizations forward."
        path="/"
        jsonLd={ORG_JSONLD}
      />
      <Hero />
      <Services />
      <WhyUs />
      <Products />
      <CtaBanner />
    </>
  )
}

function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-bg"
    >
      <div className="absolute inset-0 grid-bg" aria-hidden="true" />
      <div className="absolute inset-0 radial-glow" aria-hidden="true" />

      {/* Node network — floats right on desktop, behind text on mobile */}
      <NodeNetwork className="pointer-events-none absolute right-0 top-1/2 hidden h-[420px] w-[420px] -translate-y-1/2 opacity-90 lg:block" />
      <NodeNetwork className="pointer-events-none absolute left-1/2 top-1/2 block h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 opacity-20 lg:hidden" />

      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-32">
        <div className="max-w-2xl">
          <Reveal>
            <Eyebrow>Enterprise Technology Solutions</Eyebrow>
          </Reveal>
          <Reveal delay={60}>
            <h1
              id="hero-heading"
              className="mt-5 text-4xl font-bold leading-[1.05] text-balance sm:text-5xl lg:text-[4rem]"
            >
              Transform Your Business
              <br />
              With <span className="gradient-text">Intelligent Systems.</span>
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Qoreforma delivers automation, enterprise software, and cloud
              platforms engineered for scale. From digital transformation to
              proprietary SaaS — we build what moves organizations forward.
            </p>
          </Reveal>
          <Reveal delay={180}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button as="a" href="#solutions">
                Explore Solutions
              </Button>
              <Button as="link" to="/contact" variant="ghost">
                Talk to Us
              </Button>
            </div>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-14">
              <p className="text-xs font-medium uppercase tracking-wider text-muted">
                Trusted by forward-thinking organizations
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-9 w-24 rounded-md border border-line bg-bg-secondary/60"
                    aria-hidden="true"
                  />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section
      id="solutions"
      aria-labelledby="solutions-heading"
      className="scroll-mt-24 bg-bg-secondary"
    >
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <Reveal className="max-w-2xl">
          <Eyebrow>Our Solutions</Eyebrow>
          <h2
            id="solutions-heading"
            className="mt-4 text-3xl font-bold text-balance sm:text-4xl"
          >
            Built for the Problems That Matter
          </h2>
          <p className="mt-3 text-sm text-muted">
            From automation systems to cloud platforms, learn how Qoreforma transforms organizations.{" "}
            <a href="/contact" className="text-accent hover:text-accent/80 transition font-medium">
              Discuss your needs with our team.
            </a>
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => {
            const Icon = s.icon
            return (
              <Reveal key={s.title} delay={(i % 3) * 80}>
                <article className="glass group h-full rounded-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60">
                  <div className="flex h-12 w-12 items-center justify-center rounded-btn bg-accent/10 text-accent shadow-glow">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-content">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {s.desc}
                  </p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function WhyUs() {
  return (
    <section aria-labelledby="why-heading" className="bg-bg">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>Why Qoreforma</Eyebrow>
          <h2
            id="why-heading"
            className="mt-4 text-3xl font-bold text-balance sm:text-4xl"
          >
            Why Organizations Choose Qoreforma
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {PILLARS.map((p, i) => {
            const Icon = p.icon
            return (
              <Reveal key={p.title} delay={i * 90} className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-card border border-line bg-bg-secondary text-accent-2 shadow-glow">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-content">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {p.desc}
                </p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Products() {
  const [email, setEmail] = useState("")
  const [joined, setJoined] = useState(false)

  const onSubmit = (e) => {
    e.preventDefault()
    if (email.trim()) setJoined(true)
  }

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="scroll-mt-24 bg-bg-secondary"
    >
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2
            id="products-heading"
            className="text-3xl font-bold text-balance sm:text-4xl"
          >
            Our Software <span className="gradient-text">Products</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            We don&apos;t just build for clients — we ship our own. Qoreforma
            WorkSuite is our flagship management platform, now in early access.
          </p>
        </Reveal>

        <Reveal className="mx-auto mt-12 max-w-2xl">
          <div className="animate-border-pulse rounded-card border bg-bg/60 p-8 backdrop-blur-md sm:p-10">
            <span className="inline-block rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-2">
              Early Access
            </span>
            <h3 className="mt-4 font-display text-2xl font-bold text-content">
              Qoreforma WorkSuite
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              An all-in-one business management platform — projects, teams,
              billing, and analytics in one place.
            </p>

            {joined ? (
              <p className="mt-6 rounded-btn border border-accent/40 bg-accent/10 px-4 py-3 text-sm font-medium text-content">
                You&apos;re on the list. We&apos;ll be in touch as WorkSuite opens up.
              </p>
            ) : (
              <form
                onSubmit={onSubmit}
                className="mt-6 flex flex-col gap-3 sm:flex-row"
              >
                <label htmlFor="waitlist-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="waitlist-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="min-h-[44px] flex-1 rounded-btn border border-line bg-bg px-4 py-3 text-sm text-content outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/40"
                />
                <Button type="submit" className="sm:w-auto">
                  Join Waitlist <ArrowRight className="h-4 w-4" />
                </Button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function CtaBanner() {
  return (
    <section aria-labelledby="cta-heading" className="bg-bg">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div
          className="rounded-card px-6 py-14 text-center sm:px-12"
          style={{
            backgroundImage:
              "linear-gradient(120deg, #1D4ED8, #0EA5E9)",
          }}
        >
          <h2
            id="cta-heading"
            className="text-3xl font-bold text-balance text-white sm:text-4xl"
          >
            Ready to Engineer Your Future?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base text-white/90">
            Let&apos;s talk about what you&apos;re building.
          </p>
          <div className="mt-8 flex justify-center">
            <Button as="link" to="/contact" variant="white">
              Start a Conversation
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

import { useState } from "react"
import { Mail, Phone, MapPin, Clock, MessageSquare, Globe, CheckCircle2 } from "lucide-react"
import Seo from "../components/Seo.jsx"
import { Button, Eyebrow } from "../components/ui.jsx"

const INFO_CARDS = [
  { icon: Clock, title: "Response Time", value: "< 24hrs" },
  { icon: MessageSquare, title: "Consultations", value: "Free first call" },
  { icon: Globe, title: "Coverage", value: "Remote & On-site" },
]

const inputCls =
  "min-h-[44px] w-full rounded-btn border border-line bg-bg-secondary/60 px-4 py-3 text-sm text-content outline-none backdrop-blur-md transition placeholder:text-muted/70 focus:border-accent focus:ring-2 focus:ring-accent/40"

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" })

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const onSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <Seo
        title="Contact — Qoreforma Solution Limited"
        description="Reach out to Qoreforma and our team will get back to you within 1 business day. Free first consultation, remote and on-site coverage."
        path="/contact"
      />

      <section aria-labelledby="contact-heading" className="relative overflow-hidden bg-bg">
        <div className="absolute inset-0 grid-bg" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-24">
          <div className="max-w-2xl">
            <Eyebrow>Get in Touch</Eyebrow>
            <h1
              id="contact-heading"
              className="mt-4 text-4xl font-bold leading-tight text-balance sm:text-5xl"
            >
              Let&apos;s Build Something Together
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              Reach out and our team will get back to you within 1 business day.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-2">
            {/* Form */}
            <div className="glass rounded-card p-6 sm:p-8">
              {submitted ? (
                <div className="flex flex-col items-start gap-4 py-8">
                  <CheckCircle2 className="h-12 w-12 text-accent-2" />
                  <h2 className="text-2xl font-bold text-content">Message received</h2>
                  <p className="text-muted">
                    We&apos;ve received your message. Expect to hear from us within 24
                    hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="flex flex-col gap-5">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-medium text-content">
                      Name
                    </label>
                    <input id="name" type="text" required value={form.name} onChange={update("name")} className={inputCls} placeholder="Jane Doe" />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-2 block text-sm font-medium text-content">
                      Email
                    </label>
                    <input id="email" type="email" required value={form.email} onChange={update("email")} className={inputCls} placeholder="jane@company.com" />
                  </div>
                  <div>
                    <label htmlFor="company" className="mb-2 block text-sm font-medium text-content">
                      Company
                    </label>
                    <input id="company" type="text" value={form.company} onChange={update("company")} className={inputCls} placeholder="Acme Inc." />
                  </div>
                  <div>
                    <label htmlFor="message" className="mb-2 block text-sm font-medium text-content">
                      What are you looking to build?
                    </label>
                    <textarea id="message" rows={4} required value={form.message} onChange={update("message")} className={`${inputCls} resize-y`} placeholder="Tell us about your project..." />
                  </div>
                  <Button type="submit" className="w-full sm:w-auto">
                    Submit
                  </Button>
                </form>
              )}
            </div>

            {/* Info */}
            <div className="flex flex-col gap-8">
              <ul className="flex flex-col gap-5">
                <li className="flex items-start gap-4">
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-btn bg-accent/10 text-accent">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-content">Email</p>
                    <p className="text-sm text-muted">hello@qoreforma.com</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-btn bg-accent/10 text-accent">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-content">Phone</p>
                    <p className="text-sm text-muted">+234 (0) 800 000 0000</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-btn bg-accent/10 text-accent">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-content">Location</p>
                    <p className="text-sm text-muted">Lagos, Nigeria</p>
                  </div>
                </li>
              </ul>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {INFO_CARDS.map((c) => {
                  const Icon = c.icon
                  return (
                    <div key={c.title} className="glass rounded-card p-4">
                      <Icon className="h-5 w-5 text-accent-2" />
                      <p className="mt-3 text-xs font-medium uppercase tracking-wide text-muted">
                        {c.title}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-content">{c.value}</p>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

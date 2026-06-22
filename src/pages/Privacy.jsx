import Seo from "../components/Seo.jsx"
import LegalPage from "../components/LegalPage.jsx"

const SECTIONS = [
  {
    heading: "Data We Collect",
    body: "We collect information you provide directly to us, such as your name, email address, company, and any details you include when contacting us or joining a waitlist. We also collect limited technical data such as browser type and pages visited to improve our services.",
  },
  {
    heading: "How We Use It",
    body: "We use your information to respond to enquiries, deliver and improve our services, communicate product updates you have requested, and meet our legal obligations. We do not sell your personal data.",
  },
  {
    heading: "Third Parties",
    body: "We may share data with trusted service providers who help us operate our business, such as hosting and analytics providers. These parties are bound by confidentiality obligations and may only use the data to provide services to us.",
  },
  {
    heading: "Your Rights",
    body: "You have the right to access, correct, or delete your personal data, and to object to or restrict certain processing. To exercise these rights, contact us using the details below.",
  },
  {
    heading: "Contact",
    body: "If you have questions about this Privacy Policy or how we handle your data, reach out to us at hello@qoreforma.com.",
  },
]

export default function Privacy() {
  return (
    <>
      <Seo
        title="Privacy Policy — Qoreforma Solution Limited"
        description="How Qoreforma Solution Limited collects, uses, and protects your personal data."
        path="/privacy"
        noindex
      />
      <LegalPage title="Privacy Policy" updated="January 2025" sections={SECTIONS} />
    </>
  )
}

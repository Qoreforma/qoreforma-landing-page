import Seo from "../components/Seo.jsx"
import LegalPage from "../components/LegalPage.jsx"

const SECTIONS = [
  {
    heading: "Acceptance of Terms",
    body: "By accessing or using the Qoreforma website and services, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you should not use our services.",
  },
  {
    heading: "Use of Services",
    body: "You agree to use our services only for lawful purposes and in accordance with these terms. You must not misuse, disrupt, or attempt to gain unauthorised access to our systems or networks.",
  },
  {
    heading: "Intellectual Property",
    body: "All content, branding, and software provided by Qoreforma remains our property or that of our licensors. Work delivered under a client engagement is governed by the specific agreement for that engagement — your IP stays yours.",
  },
  {
    heading: "Limitation of Liability",
    body: "Our services are provided on an \u201Cas is\u201D basis. To the fullest extent permitted by law, Qoreforma is not liable for any indirect, incidental, or consequential damages arising from your use of our services.",
  },
  {
    heading: "Changes & Contact",
    body: "We may update these terms from time to time. Continued use of our services after changes constitutes acceptance of the revised terms. For questions, contact us at hello@qoreforma.com.",
  },
]

export default function Terms() {
  return (
    <>
      <Seo
        title="Terms of Service — Qoreforma Solution Limited"
        description="The terms and conditions governing your use of Qoreforma Solution Limited's website and services."
        path="/terms"
        noindex
      />
      <LegalPage title="Terms of Service" updated="January 2025" sections={SECTIONS} />
    </>
  )
}

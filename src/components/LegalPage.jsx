export default function LegalPage({ title, updated, sections }) {
  return (
    <section aria-labelledby="legal-heading" className="bg-bg">
      <div className="mx-auto max-w-[720px] px-4 py-16 sm:px-6 lg:py-24">
        <h1 id="legal-heading" className="text-4xl font-bold text-balance">
          {title}
        </h1>
        <p className="mt-3 text-sm text-muted">Last updated: {updated}</p>

        <div className="mt-10 flex flex-col gap-8">
          {sections.map((s) => (
            <div key={s.heading}>
              <h2 className="text-xl font-semibold text-content">{s.heading}</h2>
              <p className="mt-3 text-base leading-relaxed text-muted">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

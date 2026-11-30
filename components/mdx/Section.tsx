interface SectionProps {
  title?: string
  /** Anchor id for the heading (otherwise the table of contents makes one from the title). */
  id?: string
  /** Small uppercase label above the heading, e.g. "01 · Problem". */
  eyebrow?: string
  children: React.ReactNode
}

/* Type hierarchy on case study pages:
   H1  title         Cooper Black, --text-hero-xl
   H2  section       Bookmania Bold, --text-h1 (28–36px)
   H3  sub-section   Eurostile Bold, 19–22px
   P   body          Eurostile 16px, full column width
   caption / labels  Eurostile 11–13px */
export function Section({ title, id, eyebrow, children }: SectionProps) {
  return (
    <section className="border-t border-border py-14 md:py-16">
      {eyebrow && <p className="cs-eyebrow">{eyebrow}</p>}
      {title && (
        <h2
          id={id}
          className="mb-6 scroll-mt-24 font-serif font-bold leading-tight text-foreground"
          style={{ fontSize: 'var(--text-h1)' }}
        >
          {title}
        </h2>
      )}
      <div>{children}</div>
    </section>
  )
}

import Image from 'next/image'

interface QuoteCardProps {
  name: string
  role: string
  image?: string
  children: React.ReactNode
  /** Smaller card and text. */
  compact?: boolean
}

function extractText(children: React.ReactNode): string {
  if (typeof children === 'string') return children.trim()
  if (Array.isArray(children)) return children.map(extractText).join(' ').trim()
  if (children && typeof children === 'object' && 'props' in children) {
    return extractText((children as React.ReactElement).props.children)
  }
  return ''
}

/*
 * Quote: light Sand card with a Rust edge (chosen Nov 2026, "Option B").
 * Quote in Bookmania Light Italic; name in Eurostile Bold Rust; role in gray. Styles live in app/case-study.css.
 */
export function QuoteCard({ name, role, image, children, compact = false }: QuoteCardProps) {
  return (
    <figure className={`qc${compact ? ' qc--compact' : ''}`}>
      <blockquote className="qc-text">&ldquo;{extractText(children)}&rdquo;</blockquote>
      <figcaption className="qc-by">
        {image && (
          <span className="qc-avatar">
            <Image src={image} alt={name} fill sizes="44px" className="object-cover" />
          </span>
        )}
        <span>
          <span className="qc-name">{name}</span>
          <span className="qc-role">{role}</span>
        </span>
      </figcaption>
    </figure>
  )
}

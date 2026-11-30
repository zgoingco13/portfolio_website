/*
 * Key Insight: split panel.
 *   Left  — Forest block: "Key insight" eyebrow (honey), a short Bookmania Bold title, a faint ridge silhouette.
 *   Right — light Sand panel holding the insight itself. Lists become rust-numbered steps (01, 02, 03).
 * Side by side when the box is at least 640px wide; stacked (Forest on top) in narrow columns and on phones.
 */
export function KeyInsight({
  children,
  label = 'Key insight',
  title,
}: {
  children: React.ReactNode
  /** Small label above the title. */
  label?: string
  /** Short heading on the Forest side, e.g. "Why beginners show up underprepared". */
  title?: string
  /** Kept for older content; no longer changes the layout. */
  compact?: boolean
}) {
  // Older content passed the heading as `label`; treat a custom label as the title.
  const isDefaultLabel = label.toLowerCase() === 'key insight'
  const heading = title ?? (isDefaultLabel ? undefined : label)
  const eyebrow = title || !isDefaultLabel ? (title ? label : 'Key insight') : undefined

  return (
    <div className="ki-wrap">
      <div className="key-insight ki-grid">
        <div className="ki-head">
          {eyebrow && <p className="ki-eyebrow">{eyebrow}</p>}
          <p className="ki-title">{heading ?? 'Key insight'}</p>
          <svg className="ki-ridge" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 120 L0 70 L180 30 L330 75 L520 20 L700 80 L880 35 L1050 70 L1200 40 L1200 120Z" opacity=".06" />
            <path d="M0 120 L0 90 L220 60 L420 95 L640 55 L860 100 L1040 65 L1200 90 L1200 120Z" opacity=".08" />
          </svg>
        </div>
        <div className="ki-body">{children}</div>
      </div>
    </div>
  )
}

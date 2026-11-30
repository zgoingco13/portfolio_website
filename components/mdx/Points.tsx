/** Bite-size points: a row of short, titled chunks instead of a paragraph.
 *  `flow` puts arrows between the points (→ side by side, ↓ when stacked), for steps or versions that build on each other. */
export function Points({ children, cols = 3, flow = false }: { children: React.ReactNode; cols?: 2 | 3 | 4; flow?: boolean }) {
  return (
    <div className={`cs-points${flow ? ' cs-points--flow' : ''}`} style={{ '--cols': String(cols) } as React.CSSProperties}>
      {children}
    </div>
  )
}

export function Point({ title, stat = false, children }: { title: string; /** Big number styling for a statistic. */ stat?: boolean; children: React.ReactNode }) {
  return (
    <div className="cs-point">
      <p className={`cs-point-title${stat ? ' cs-point-stat' : ''}`}>{title}</p>
      <div>{children}</div>
    </div>
  )
}

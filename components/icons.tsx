import type { CSSProperties, ReactNode } from "react"

/**
 * The site's own small icon set (replaces lucide-react).
 * Drawn on a 24 × 24 grid with round caps, to sit next to the footprint mark.
 * Same props as before: className / size / strokeWidth / color / style.
 */
type IconProps = {
  className?: string
  size?: number
  strokeWidth?: number
  color?: string
  style?: CSSProperties
  "aria-hidden"?: boolean | "true" | "false"
}

function Icon({ className, size = 24, strokeWidth = 1.75, color = "currentColor", style, children, ...rest }: IconProps & { children: ReactNode }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      aria-hidden={rest["aria-hidden"] ?? true}
      focusable="false"
    >
      {children}
    </svg>
  )
}

export const ArrowRight = (p: IconProps) => <Icon {...p}><path d="M4 12h15" /><path d="M14 6.5 19.5 12 14 17.5" /></Icon>
export const ArrowLeft = (p: IconProps) => <Icon {...p}><path d="M20 12H5" /><path d="M10 6.5 4.5 12 10 17.5" /></Icon>
export const ArrowUpRight = (p: IconProps) => <Icon {...p}><path d="M6.5 17.5 17 7" /><path d="M9 6.5h8.5V15" /></Icon>
export const ChevronLeft = (p: IconProps) => <Icon {...p}><path d="M14.5 5.5 8 12l6.5 6.5" /></Icon>
export const ChevronRight = (p: IconProps) => <Icon {...p}><path d="M9.5 5.5 16 12l-6.5 6.5" /></Icon>
export const ChevronDown = (p: IconProps) => <Icon {...p}><path d="M5.5 9 12 15.5 18.5 9" /></Icon>
export const X = (p: IconProps) => <Icon {...p}><path d="M6 6l12 12" /><path d="M18 6 6 18" /></Icon>
export const Menu = (p: IconProps) => <Icon {...p}><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h10" /></Icon>
export const Mail = (p: IconProps) => <Icon {...p}><rect x="3" y="5.5" width="18" height="13" rx="1.5" /><path d="m3.5 7 8.5 6.5L20.5 7" /></Icon>
export const Linkedin = (p: IconProps) => (
  <Icon {...p}>
    <rect x="3" y="3" width="18" height="18" rx="2.5" />
    <path d="M8 10.5V16.5" /><path d="M8 7.5v.01" />
    <path d="M12 16.5v-6" /><path d="M12 13.2c0-1.6 1-2.7 2.3-2.7s2.2.9 2.2 2.6v3.4" />
  </Icon>
)
export const FileText = (p: IconProps) => <Icon {...p}><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4" /><path d="M9 12h6" /><path d="M9 16h6" /></Icon>
export const Clock = (p: IconProps) => <Icon {...p}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></Icon>
export const MapPin = (p: IconProps) => <Icon {...p}><path d="M12 21s6.5-5.8 6.5-11a6.5 6.5 0 0 0-13 0c0 5.2 6.5 11 6.5 11z" /><circle cx="12" cy="10" r="2.2" /></Icon>
export const Camera = (p: IconProps) => <Icon {...p}><path d="M4 8h3l1.8-2.5h6.4L17 8h3v11H4z" /><circle cx="12" cy="13" r="3.2" /></Icon>

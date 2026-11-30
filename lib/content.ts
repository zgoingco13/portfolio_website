import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const contentRoot = path.join(process.cwd(), 'content')

export interface CaseStudyFrontmatter {
  title: string
  tagline: string
  slug: string
  year: number
  projectType: string
  duration: string
  role: string[]
  team: string[]
  tools: string[]
  tags: string[]
  coverImage?: string
  coverImageAlt?: string
  thumbnailImage?: string
  /** Short muted clip shown over the thumbnail on hover (Work page cards) */
  hoverVideo?: string
  summary: string
  featured: boolean
  order: number
  heroVariant?: 'default' | 'product-and-logo' | 'devices-and-logo'
  heroWatch?: string
  heroPhone?: string
  heroLogo?: string
  /** Alt text for the two product-and-logo images (defaults say watch / phone) */
  heroWatchAlt?: string
  /** product-and-logo: one image holding all devices, shown under the logo instead of heroWatch + heroPhone */
  heroDevices?: string
  heroDevicesAlt?: string
  heroPhoneAlt?: string
  heroLaptopLeft?: string
  heroLaptopRight?: string
  /** The solution in one or two sentences, shown first under the title. */
  bigIdea?: string
  /** What kind of product it is and where it runs, e.g. "Responsive web app · laptop or phone browser". */
  platform?: string
  /** Two or three short "Use it to…" lines. */
  useCases?: string[]
  /** Prototype / live links, shown as buttons at the top. The first one is the primary button. */
  links?: { label: string; href: string }[]
}

function getSlugs(collection: string): string[] {
  const dir = path.join(contentRoot, collection)
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.mdx'))
    .map((f) => f.replace('.mdx', ''))
}

function getItem<T>(
  collection: string,
  slug: string
): { frontmatter: T; content: string; slug: string } | null {
  const filePath = path.join(contentRoot, collection, `${slug}.mdx`)
  if (!fs.existsSync(filePath)) return null
  const raw = fs.readFileSync(filePath, 'utf-8')
  const { data, content } = matter(raw)
  return { frontmatter: data as T, content, slug }
}

export function getCaseStudy(slug: string) {
  return getItem<CaseStudyFrontmatter>('case-studies', slug)
}

export function getAllCaseStudies(): (CaseStudyFrontmatter & { slug: string })[] {
  return getSlugs('case-studies')
    .map((slug) => {
      const item = getCaseStudy(slug)
      return item ? { ...item.frontmatter, slug } : null
    })
    .filter(Boolean)
    .sort((a, b) => (a!.order ?? 99) - (b!.order ?? 99)) as (CaseStudyFrontmatter & {
    slug: string
  })[]
}

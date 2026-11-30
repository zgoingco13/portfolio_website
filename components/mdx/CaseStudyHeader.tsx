import type React from 'react'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import type { CaseStudyFrontmatter } from '@/lib/content'

type CSSVars = React.CSSProperties & Record<`--${string}`, string>

/** Logo row shared by the logo heroes. Height comes from .cs-hero-logo in globals.css. */
function HeroLogo({ src, alt, logoH }: { src: string; alt: string; logoH?: string }) {
  return (
    <div className="cs-hero-logo" style={logoH ? ({ '--hero-logo-h': logoH } as CSSVars) : undefined}>
      <Image src={src} alt={alt} fill sizes="100vw" className="object-contain object-center" priority />
    </div>
  )
}

function ProductAndLogoHero({
  heroWatch,
  heroPhone,
  heroLogo,
  title,
  heroWatchAlt,
  heroPhoneAlt,
}: {
  heroWatch: string
  heroPhone: string
  heroLogo?: string
  title: string
  heroWatchAlt?: string
  heroPhoneAlt?: string
}) {
  return (
    <div className="cs-hero">
      {heroLogo && <HeroLogo src={heroLogo} alt={`${title} logo`} logoH="160px" />}

      {/* Watch + phone side-by-side, filling the rest of the first screen */}
      <div className="cs-hero-media flex items-center gap-2" style={{ '--hero-mobile-h': 'min(420px, 44vw)' } as CSSVars}>
        <div className="relative h-full flex-1">
          <Image
            src={heroWatch}
            alt={heroWatchAlt ?? `${title} — watch`}
            fill
            sizes="50vw"
            className="object-contain object-right"
            priority
          />
        </div>
        <div className="relative h-full flex-1">
          <Image
            src={heroPhone}
            alt={heroPhoneAlt ?? `${title} — phone`}
            fill
            sizes="50vw"
            className="object-contain object-left"
            priority
          />
        </div>
      </div>
    </div>
  )
}

function LogoAndDevicesImageHero({
  heroLogo,
  heroDevices,
  heroDevicesAlt,
  title,
}: {
  heroLogo?: string
  heroDevices: string
  heroDevicesAlt?: string
  title: string
}) {
  return (
    <div className="cs-hero">
      {heroLogo && <HeroLogo src={heroLogo} alt={`${title} logo`} />}
      <div className="cs-hero-media" style={{ '--hero-mobile-h': 'min(380px, 60vw)' } as CSSVars}>
        <Image
          src={heroDevices}
          alt={heroDevicesAlt ?? `${title} on devices`}
          fill
          sizes="100vw"
          className="object-contain object-center"
          priority
        />
      </div>
    </div>
  )
}

function DevicesAndLogoHero({
  heroLaptopLeft,
  heroPhone,
  heroLaptopRight,
  heroLogo,
  title,
}: {
  heroLaptopLeft: string
  heroPhone: string
  heroLaptopRight?: string
  heroLogo?: string
  title: string
}) {
  const cell = (src: string, alt: string, sizes: string, pos: string) => (
    <div className="relative h-full">
      <Image src={src} alt={alt} fill sizes={sizes} className={`object-contain ${pos}`} priority />
    </div>
  )
  return (
    <div className="cs-hero">
      {heroLogo && <HeroLogo src={heroLogo} alt={`${title} banner`} />}

      {heroLaptopRight ? (
        /* laptop · phone · laptop */
        <div
          className="cs-hero-media grid grid-cols-[5fr_2fr_5fr] items-center gap-2 md:gap-4"
          style={{ '--hero-mobile-h': '34vw' } as CSSVars}
        >
          {cell(heroLaptopLeft, `${title} on a laptop`, '40vw', 'object-right')}
          {cell(heroPhone, `${title} on a phone`, '20vw', 'object-center')}
          {cell(heroLaptopRight, `${title} on a second laptop`, '40vw', 'object-left')}
        </div>
      ) : (
        /* laptop + phone, as large as the first screen allows */
        <div
          className="cs-hero-media grid grid-cols-[3fr_1fr] items-center gap-3 md:gap-6"
          style={{ '--hero-mobile-h': '52vw' } as CSSVars}
        >
          {cell(heroLaptopLeft, `${title} on a laptop`, '70vw', 'object-right')}
          {cell(heroPhone, `${title} on a phone`, '25vw', 'object-left')}
        </div>
      )}
    </div>
  )
}

function DefaultHero({ coverImage, title }: { coverImage: string; title: string }) {
  return (
    <div className="cs-hero">
      <div className="cs-hero-media overflow-hidden rounded-2xl" style={{ '--hero-mobile-h': 'min(500px, 75vh)' } as CSSVars}>
        <Image src={coverImage} alt={title} fill sizes="100vw" className="object-contain" priority />
      </div>
    </div>
  )
}

/** One label + value row in the Project details panel. */
function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="cs-fact">
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  )
}

/*
 * Case study header, the same on every case study:
 *   1. Hero: the product, large, filling the first screen
 *   2. Eyebrow · title · tagline
 *   3. At a glance: the big idea, platform, use cases and prototype links (left)
 *      + Project details: role, team, timeline, tools, skills (right)
 * Tools and skills only ever appear in the Project details panel.
 */
export function CaseStudyHeader({ frontmatter }: { frontmatter: CaseStudyFrontmatter }) {
  const {
    title,
    tagline,
    projectType,
    year,
    duration,
    role,
    team,
    tools,
    tags,
    coverImage,
    heroVariant,
    heroWatch,
    heroPhone,
    heroLogo,
    heroWatchAlt,
    heroPhoneAlt,
    heroDevices,
    heroDevicesAlt,
    heroLaptopLeft,
    heroLaptopRight,
    bigIdea,
    platform,
    useCases,
    links,
  } = frontmatter

  const timeline = duration && duration.includes(String(year)) ? duration : [duration, year].filter(Boolean).join(', ')

  return (
    <header className="mb-4">
      <div className="cs-hero-wrap">
        {heroVariant === 'product-and-logo' && heroDevices ? (
          <LogoAndDevicesImageHero
            heroLogo={heroLogo}
            heroDevices={heroDevices}
            heroDevicesAlt={heroDevicesAlt}
            title={title}
          />
        ) : heroVariant === 'product-and-logo' && heroWatch && heroPhone ? (
          <ProductAndLogoHero
            heroWatch={heroWatch}
            heroPhone={heroPhone}
            heroLogo={heroLogo}
            title={title}
            heroWatchAlt={heroWatchAlt}
            heroPhoneAlt={heroPhoneAlt}
          />
        ) : heroVariant === 'devices-and-logo' && heroLaptopLeft && heroPhone ? (
          <DevicesAndLogoHero
            heroLaptopLeft={heroLaptopLeft}
            heroPhone={heroPhone}
            heroLaptopRight={heroLaptopRight}
            heroLogo={heroLogo}
            title={title}
          />
        ) : coverImage ? (
          <DefaultHero coverImage={coverImage} title={title} />
        ) : null}
      </div>

      <h1 className="font-display leading-none text-foreground" style={{ fontSize: 'var(--text-hero-xl)' }}>
        {title}
      </h1>
      <p className="cs-tagline">{tagline}</p>

      <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-12">
        {/* At a glance */}
        <div>
          {bigIdea && (
            <div className="cs-big-idea">
              <p className="cs-big-idea-text">{bigIdea}</p>
            </div>
          )}

          {(platform || useCases?.length) && (
            <div className="mt-8 grid gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
              {platform && (
                <div>
                  <p className="cs-eyebrow">Platform</p>
                  <p className="cs-glance-text">{platform}</p>
                </div>
              )}
              {useCases?.length ? (
                <div>
                  <p className="cs-eyebrow">Use it to</p>
                  <ul className="cs-use-cases">
                    {useCases.map((u) => (
                      <li key={u}>{u}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          )}

          {links?.length ? (
            <div className="mt-8 flex flex-wrap gap-3">
              {links.map((l, i) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`cs-link-btn ${i === 0 ? 'cs-link-btn--primary' : ''}`}
                >
                  {l.label}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          ) : null}
        </div>

        {/* Project details: the one place for role, team, tools and skills */}
        <aside className="cs-facts" aria-label="Project details">
          <p className="cs-eyebrow">Project details</p>
          <dl>
            {projectType && <Fact label="Project">{projectType}</Fact>}
            {role?.length ? <Fact label="Role">{role.join(' · ')}</Fact> : null}
            {team?.length ? <Fact label="Team">{team.join(', ')}</Fact> : null}
            {timeline && <Fact label="Timeline">{timeline}</Fact>}
            {tools?.length ? <Fact label="Tools">{tools.join(' · ')}</Fact> : null}
            {tags?.length ? <Fact label="Skills">{tags.join(' · ')}</Fact> : null}
          </dl>
        </aside>
      </div>
    </header>
  )
}

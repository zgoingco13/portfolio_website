import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { CurrentlyPhoto } from "@/components/CurrentlyPhoto"
import { JourneyTimeline } from "@/components/JourneyTimeline"
import { Clock, Mail, Linkedin, FileText, MapPin } from "lucide-react"
import { Print } from "@/components/footstep-trail"

export const metadata: Metadata = {
  title: "About · Czarina Goingco · zgoingco",
  description:
    "A UX designer and researcher based in Los Angeles who uses prototyping and storytelling to prepare people to manage their health and their time outdoors.",
}

const timeline = [
  {
    year: "2019",
    dotColor: "var(--color-moss)",
    eyebrow: "Science",
    photo: "/images/about/timeline/2019-science.jpg",
    photoAlt: "Graduating from UC San Diego, Biochemistry & Chemistry",
    description: "Graduated UC San Diego with a BS in Biochemistry & Chemistry.",
  },
  {
    year: "2020",
    dotColor: "#B8A968",
    eyebrow: "Detour",
    photo: "/images/about/timeline/2020-detour.jpg",
    photoAlt: "Running a specialty coffee shop during the pandemic",
    description:
      "Pandemic year. Managed a specialty coffee shop and learned how to run small operations under hard constraints.",
  },
  {
    year: "2021",
    dotColor: "var(--color-honey)",
    eyebrow: "Lab",
    photo: "/images/about/timeline/2021-lab.jpg",
    photoAlt: "Pulling samples from liquid nitrogen at Scripps Research",
    description: "Returned to science as a research assistant.",
  },
  {
    year: "2022",
    dotColor: "var(--color-amber)",
    eyebrow: "Care",
    photo: "/images/about/timeline/2022-care.jpg",
    photoAlt: "Orthopedic technician training with my cohort",
    description: "Certified as an orthopedic technician.",
  },
  {
    year: "2022 – 2025",
    dotColor: "var(--color-amber)",
    eyebrow: "Clinic · TMPN Ortho",
    photo: "/images/about/timeline/2022-clinic.jpg",
    photoAlt: "On shift at the clinic",
    description:
      "Three years at TMPN Ortho: fitting casts, splinting fractures, and learning how care lands when it's hands-on.",
  },
  {
    year: "2023",
    dotColor: "var(--color-moss)",
    eyebrow: "Climbing · LCC + Asian Ascenders",
    photo: "/images/about/timeline/2023-climbing.jpg",
    photoAlt: "Ladies Climbing Coalition (top) and Asian Ascenders at Sender One (bottom)",
    description:
      "Joined Ladies Climbing Coalition and Asian Ascenders, and finally found people to climb with consistently.",
  },
  {
    year: "2024 – 2025",
    dotColor: "var(--color-rust)",
    eyebrow: "REI",
    photo: "/images/about/timeline/2024-rei.jpg",
    photoAlt: "On the floor at REI",
    description:
      "Sales floor + visual merchandising at REI: fitting gear, learning the rhythms of an outdoor community.",
  },
  {
    year: "2024",
    dotColor: "var(--color-rust)",
    eyebrow: "Pivot",
    photo: "/images/about/timeline/2024-pivot.jpg",
    photoAlt: "Starting SMC's Interaction Design program with my cohort",
    description:
      "Started Santa Monica College's Interaction Design program while still seeing patients on weekends.",
  },
  {
    year: "2026",
    dotColor: "var(--color-forest)",
    eyebrow: "Now · SMC",
    photo: "/images/about/timeline/2026-now.jpg",
    photoAlt: "Interaction Design graduates, SMC",
    description:
      "Graduating SMC with a BS in Interaction Design. Open to UX/UI roles and freelance.",
  },
]

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />

      <main className="flex-1">

        {/* ────────── SECTION 1–3: HERO + PHOTO + CURRENTLY (two-column on desktop) ────────── */}
        <section
          className="mx-auto w-full px-6 lg:w-3/4 lg:px-0"
          style={{
            paddingTop: "var(--space-12)",
            paddingBottom: "var(--space-10)",
          }}
        >
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-x-16 md:gap-y-12 md:items-start">

            {/* ── LEFT: eyebrow → headline → subhead → bio ── */}
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
                <Print className="block h-[7px] w-4 text-rust" />
                <span style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "11px",
                  fontWeight: 500,
                  color: "var(--color-rust)",
                  textTransform: "uppercase",
                  letterSpacing: "1.5px",
                }}>
                  My journey · how I got here
                </span>
              </div>

              <h1 style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(40px, 6vw, 56px)",
                fontWeight: 400,
                color: "var(--color-charcoal)",
                lineHeight: 1.05,
                marginBottom: "20px",
              }}>
                Same hands, new <span style={{ color: "var(--color-rust)" }}>tools.</span>
              </h1>

              <p style={{
                fontFamily: "var(--font-mid)",
                fontStyle: "italic",
                fontWeight: 300,
                fontSize: "18px",
                color: "var(--text-secondary)",
                lineHeight: 1.5,
                marginBottom: "32px",
              }}>
                A <span className="font-bold text-rust">UX designer</span> and{" "}
                <span className="font-bold text-rust">researcher</span> based in Los Angeles
                who uses prototyping and storytelling to prepare people to manage their
                health and their time outdoors.
              </p>

              <p style={{
                fontFamily: "var(--font-mid)",
                fontWeight: 400,
                fontSize: "16px",
                color: "var(--text-primary)",
                lineHeight: 1.7,
                marginBottom: "16px",
              }}>
                Before studying interaction design, I worked three years as an orthopedic
                technician. At this job, I saw where patients
                got stuck every day, including incomprehensible forms and overwhelming
                instructions. I also watched fellow coworkers and doctors work around
                overcomplicated electronic health records to document each visit. Seeing
                this motivated me to make healthcare tools easier to navigate.
              </p>

              <p style={{
                fontFamily: "var(--font-mid)",
                fontWeight: 400,
                fontSize: "16px",
                color: "var(--text-primary)",
                lineHeight: 1.7,
                marginBottom: "16px",
              }}>
                When I started climbing, I struggled to find other women, especially
                women of color, to climb with consistently and go on outdoor trips. Friends
                tipped me off to Ladies Climbing Coalition and Asian Ascenders. After being
                an active member for a while, I became an LCC leader to guide climbers who
                were once in my shoes.
              </p>

              <p style={{
                fontFamily: "var(--font-mid)",
                fontWeight: 400,
                fontSize: "16px",
                color: "var(--text-primary)",
                lineHeight: 1.7,
                marginBottom: "16px",
              }}>
                In these groups and on the retail floor at REI, I see the same barriers
                again and again. Beginners aren&apos;t sure how to plan their first outdoor
                trip, gear is expensive, and many gyms are dominated by people with higher
                incomes. That&apos;s why I design outdoor tools with first-timers in mind.
              </p>

              <p style={{
                fontFamily: "var(--font-mid)",
                fontWeight: 400,
                fontSize: "16px",
                color: "var(--text-primary)",
                lineHeight: 1.7,
              }}>
                My work spans wellness apps, outdoor tools, and emotional design,
                all built to foster connection through shared experience.
              </p>

            </div>

            {/* ── RIGHT (row 1): photo + caption ── */}

              {/* Photo */}
              <div>
                <div style={{
                  width: "100%",
                  aspectRatio: "4 / 3",
                  borderRadius: "var(--radius-md)",
                  overflow: "hidden",
                  position: "relative",
                }}>
                  <Image
                    src="/images/about/canada.jpeg"
                    alt="Czarina exploring downtown Jasper"
                    fill
                    className="object-cover"
                    style={{ objectPosition: "35% 30%" }}
                    priority
                  />
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px", marginTop: "10px" }}>
                  <MapPin size={11} strokeWidth={2} color="var(--color-rust)" />
                  <span style={{
                    fontFamily: "var(--font-mid)",
                    fontStyle: "italic",
                    fontWeight: 300,
                    fontSize: "12px",
                    color: "var(--text-secondary)",
                    lineHeight: 1.4,
                  }}>
                    Exploring downtown Jasper, AB, Canada
                  </span>
                </div>
              </div>

              {/* ── LEFT (row 2): Reach out, top-aligned with Currently ── */}
              <div>
              <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "20px" }}>
                <span style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "11px",
                  fontWeight: 500,
                  color: "var(--color-rust)",
                  textTransform: "uppercase",
                  letterSpacing: "1.5px",
                }}>
                  Reach out
                </span>
                <div style={{
                  flex: 1,
                  height: "1px",
                  background: "linear-gradient(to right, var(--color-rust), transparent)",
                  opacity: 0.4,
                }} />
              </div>
    
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <a
                  href="https://www.linkedin.com/in/czarinagoingco/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    padding: "14px 16px",
                    background: "rgba(255,255,255,0.4)",
                    border: "0.5px solid var(--border-subtle)",
                    borderRadius: "var(--radius-md)",
                    textDecoration: "none",
                    color: "var(--text-primary)",
                  }}
                >
                  <Linkedin size={14} strokeWidth={2} color="var(--color-rust)" style={{ flexShrink: 0 }} />
                  <span style={{ fontFamily: "var(--font-mid)", fontSize: "14px", fontWeight: 500 }}>LinkedIn</span>
                </a>
                <Link
                  href="/contact"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    padding: "14px 16px",
                    background: "rgba(255,255,255,0.4)",
                    border: "0.5px solid var(--border-subtle)",
                    borderRadius: "var(--radius-md)",
                    textDecoration: "none",
                    color: "var(--text-primary)",
                  }}
                >
                  <Mail size={14} strokeWidth={2} color="var(--color-rust)" style={{ flexShrink: 0 }} />
                  <span style={{ fontFamily: "var(--font-mid)", fontSize: "14px", fontWeight: 500 }}>Email</span>
                </Link>
                <a
                  href="/files/Czarina_Goingco_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    padding: "14px 16px",
                    background: "rgba(255,255,255,0.4)",
                    border: "0.5px solid var(--border-subtle)",
                    borderRadius: "var(--radius-md)",
                    textDecoration: "none",
                    color: "var(--text-primary)",
                  }}
                >
                  <FileText size={14} strokeWidth={2} color="var(--color-rust)" style={{ flexShrink: 0 }} />
                  <span style={{ fontFamily: "var(--font-mid)", fontSize: "14px", fontWeight: 500 }}>Resume</span>
                </a>
              </div>
              </div>

              {/* ── RIGHT (row 2): Currently ── */}
              <div>
          <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "20px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <Clock size={12} strokeWidth={2} color="var(--color-rust)" />
              <span style={{
                fontFamily: "var(--font-body)",
                fontSize: "11px",
                fontWeight: 500,
                color: "var(--color-rust)",
                textTransform: "uppercase",
                letterSpacing: "1.5px",
              }}>
                Currently
              </span>
            </div>
            <div style={{
              flex: 1,
              height: "1px",
              background: "linear-gradient(to right, var(--color-rust), transparent)",
              opacity: 0.4,
            }} />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div>
              <span style={{ fontFamily: "var(--font-mid)", fontWeight: 700, fontSize: "16px", color: "var(--text-primary)" }}>
                Reading
              </span>
              <span style={{ fontFamily: "var(--font-mid)", fontWeight: 400, fontSize: "16px", color: "var(--text-primary)", lineHeight: 1.5, marginLeft: "4px" }}>
                · <a href="https://www.goodreads.com/en/book/show/40180098-the-overstory" target="_blank" rel="noopener noreferrer" style={{ color: "inherit", textDecoration: "underline", textDecorationStyle: "dotted", textDecorationColor: "var(--color-rust)", textUnderlineOffset: "4px" }}><em>The Overstory</em></a> by Richard Powers + <a href="https://www.goodreads.com/en/book/show/50887097-why-fish-don-t-exist" target="_blank" rel="noopener noreferrer" style={{ color: "inherit", textDecoration: "underline", textDecorationStyle: "dotted", textDecorationColor: "var(--color-rust)", textUnderlineOffset: "4px" }}><em>Why Fish Don&apos;t Exist</em></a> by Lulu Miller
              </span>
            </div>
            <div>
              <span style={{ fontFamily: "var(--font-mid)", fontWeight: 700, fontSize: "16px", color: "var(--text-primary)" }}>
                Last adventure
              </span>
              <span style={{ fontFamily: "var(--font-mid)", fontWeight: 400, fontSize: "16px", color: "var(--text-primary)", lineHeight: 1.5, marginLeft: "4px" }}>
                · <CurrentlyPhoto src="/images/about/tuolumne.jpg" alt="Camping in Tuolumne, Yosemite, with friends">Camping in Tuolumne, Yosemite, with friends</CurrentlyPhoto>
              </span>
            </div>
            <div>
              <span style={{ fontFamily: "var(--font-mid)", fontWeight: 700, fontSize: "16px", color: "var(--text-primary)" }}>
                Find me
              </span>
              <span style={{ fontFamily: "var(--font-mid)", fontWeight: 400, fontSize: "16px", color: "var(--text-primary)", lineHeight: 1.5, marginLeft: "4px" }}>
                · <CurrentlyPhoto src="/images/about/acl-recovery.jpg" alt="Recovering from my fourth ACL surgery">Recovering from my fourth (and hopefully last) ACL surgery</CurrentlyPhoto>
              </span>
            </div>
          </div>
              </div> {/* close Currently wrapper */}
          </div>     {/* close grid */}
        </section>

        {/* ────────── SECTION 4: TIMELINE ────────── */}
        <section
          className="mx-auto w-full px-6 lg:w-3/4 lg:px-0"
          style={{
            paddingTop: "var(--space-10)",
            paddingBottom: "var(--space-10)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "32px" }}>
            <h2 style={{
              fontFamily: "var(--font-mid)",
              fontWeight: 700,
              fontSize: "24px",
              color: "var(--color-charcoal)",
              margin: 0,
              flexShrink: 0,
            }}>
              My journey
            </h2>
            <div style={{
              flex: 1,
              height: "1px",
              background: "linear-gradient(to right, var(--color-rust), transparent)",
              opacity: 0.4,
            }} />
          </div>

          <JourneyTimeline rows={timeline} />
        </section>

        {/* ────────── SECTION 5: CATHEDRAL PHOTO ────────── */}
        <section
          className="mx-auto w-full px-6 lg:w-3/4 lg:px-0"
          style={{
            paddingTop: "var(--space-10)",
            paddingBottom: "var(--space-10)",
          }}
        >
          <div style={{
            width: "100%",
            aspectRatio: "21 / 9",
            borderRadius: "var(--radius-md)",
            overflow: "hidden",
            position: "relative",
          }}>
            <Image
              src="/images/about/cathedral.jpeg"
              alt="Climbing at Cathedral Peaks in Yosemite, CA"
              fill
              className="object-cover"
            />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", marginTop: "10px" }}>
            <MapPin size={11} strokeWidth={2} color="var(--color-rust)" />
            <span style={{
              fontFamily: "var(--font-mid)",
              fontStyle: "italic",
              fontWeight: 300,
              fontSize: "12px",
              color: "var(--text-secondary)",
              lineHeight: 1.4,
            }}>
              Climbing at Cathedral Peaks in Yosemite, CA
            </span>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  )
}

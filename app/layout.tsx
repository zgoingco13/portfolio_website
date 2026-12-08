import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import { TopoWatermark } from "@/components/TopoWatermark"
import "./globals.css"
import "./case-study.css"

export const metadata: Metadata = {
  title: "Czarina 'Z' Goingco | UX Designer",
  description:
    "A UX designer and researcher in Los Angeles who uses prototyping and storytelling to prepare people to manage their health and their time outdoors.",
  // Share previews use app/opengraph-image.jpg and app/twitter-image.jpg automatically.
  metadataBase: new URL("https://www.zgoingco.design"),
  openGraph: {
    type: "website",
    siteName: "Czarina 'Z' Goingco",
    title: "Czarina 'Z' Goingco | UX Designer",
    description: "A UX designer and researcher in Los Angeles who uses prototyping and storytelling to prepare people to manage their health and their time outdoors.",
    url: "/",
  },
  twitter: { card: "summary_large_image" },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://use.typekit.net/dwj4mwn.css" />
      </head>
      <body className="antialiased">
        <TopoWatermark />
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}

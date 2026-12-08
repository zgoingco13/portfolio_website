/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    // Case studies moved from /case-studies/:slug to /work/:slug; old links keep working.
    // Academic Projects page was removed; send old links to the work page.
    return [
      { source: '/case-studies', destination: '/work', permanent: true },
      { source: '/case-studies/:slug', destination: '/work/:slug', permanent: true },
      { source: '/academic-projects', destination: '/work', permanent: true },
      { source: '/academic-projects/:path*', destination: '/work', permanent: true },
      // Old resume link points to the current resume.
      { source: '/files/resume.pdf', destination: '/files/Czarina_Goingco_Resume.pdf', permanent: true },
    ]
  },
}

export default nextConfig

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    // Academic Projects and the Case Studies index were removed; send old links to the work page.
    // Individual case studies (/case-studies/:slug) still live.
    return [
      { source: '/case-studies', destination: '/work', permanent: true },
      { source: '/academic-projects', destination: '/work', permanent: true },
      { source: '/academic-projects/:path*', destination: '/work', permanent: true },
    ]
  },
}

export default nextConfig

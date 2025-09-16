/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Electron-specific configuration
  // Only use export for production builds, keep API routes for development
  ...(process.env.NODE_ENV === 'production' ? {
    output: 'export',
    trailingSlash: true,
    distDir: 'out',
    assetPrefix: './',
  } : {}),
  experimental: {
    esmExternals: false,
  },
}

export default nextConfig

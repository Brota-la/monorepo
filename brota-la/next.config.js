/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['lh3.googleusercontent.com', 'platform-lookaside.fbsbx.com'],
  },
  experimental: {
    serverActions: {
      allowedOrigins: ['brota.la', 'localhost:3000'],
    },
  },
  // Para build otimizado em Docker
  output: 'standalone',
}

module.exports = nextConfig

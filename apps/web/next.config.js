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
  
  // Configure webpack to handle geoip-lite properly
  webpack: (config, { isServer }) => {
    if (isServer) {
      // Mark geoip-lite as external for server-side
      config.externals = config.externals || [];
      config.externals.push('geoip-lite');
    }
    return config;
  },
}

module.exports = nextConfig

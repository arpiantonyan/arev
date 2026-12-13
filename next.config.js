/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  trailingSlash: false,
  skipTrailingSlashRedirect: true,
  async redirects() {
    return [
      { source: '/destinations/:slug', destination: '/en/destination/:slug', permanent: false },
      { source: '/destination/:slug', destination: '/en/destination/:slug', permanent: false },
      { source: '/en/destination/:slug', destination: '/en/destinations/:slug', permanent: true },
      { source: '/hy/destination/:slug', destination: '/hy/destinations/:slug', permanent: true },
      { source: '/ru/destination/:slug', destination: '/ru/destinations/:slug', permanent: true },
      { source: '/ru/goroda/:slug', destination: '/ru/destinations/:slug', permanent: false },
      { source: '/ru/goroda', destination: '/ru/destinations', permanent: false },
      { source: '/en/region/:slug', destination: '/en/regions/:slug', permanent: false },
      { source: '/hy/region/:slug', destination: '/hy/regions/:slug', permanent: false },
      { source: '/ru/region/:slug', destination: '/ru/regions/:slug', permanent: false },
      { source: '/places/:slug', destination: '/en/place/:slug', permanent: false },
      { source: '/ru/routes', destination: '/ru/itineraries', permanent: false },
      { source: '/ru/routes/:slug', destination: '/ru/itineraries/:slug', permanent: false },
      { source: '/old-site', destination: '/en', permanent: true },
      { source: '/old-site/:path*', destination: '/en/:path*', permanent: false },
    ]
  },
  async rewrites() {
    return [
      { source: '/:lang/journal/:slug/', destination: '/:lang/journal/:slug' },
      { source: '/:lang/journal/', destination: '/:lang/journal' },
      { source: '/:lang/regions/:slug/', destination: '/:lang/regions/:slug' },
      { source: '/:lang/regions/', destination: '/:lang/regions' },
      { source: '/:lang/destinations/:slug/', destination: '/:lang/destinations/:slug' },
      { source: '/:lang/destinations/', destination: '/:lang/destinations' },
    ]
  },
  async headers() {
    return [
      {
        source: '/:lang(en|hy|ru)/destinations/:slug',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=86400' }],
      },
      {
        source: '/:lang(en|hy|ru)/journal/:slug',
        headers: [{ key: 'Cache-Control', value: 'no-store, max-age=0' }],
      },
    ]
  },
}

module.exports = nextConfig

export function siteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  return configured.replace(/\/$/, '')
}

export function absoluteUrl(pathname: string) {
  if (/^https?:\/\//.test(pathname)) return pathname
  const path = pathname.startsWith('/') ? pathname : `/${pathname}`
  return `${siteUrl()}${path}`
}

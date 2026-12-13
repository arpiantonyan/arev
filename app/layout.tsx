import type { Metadata } from 'next'
import '@fontsource/cormorant-garamond/500.css'
import '@fontsource/cormorant-garamond/600.css'
import '@fontsource/cormorant-garamond/700.css'
import '@fontsource/cormorant-garamond/500-italic.css'
import '@fontsource/cormorant-garamond/600-italic.css'
import '@fontsource/outfit/300.css'
import '@fontsource/outfit/400.css'
import '@fontsource/outfit/500.css'
import '@fontsource/outfit/600.css'
import '@fontsource/outfit/700.css'
import { AtlasWidget } from '@/components/widgets'
import { JsonLd } from '@/components/ui'
import { organizationNode } from '@/lib/seo/schema'
import { siteUrl } from '@/lib/site'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: 'AREV — Armenia, beyond the familiar.',
    template: '%s | AREV',
  },
  description: 'AREV is an editorial guide to Armenia’s landscapes, towns, kitchens, and stone.',
  openGraph: {
    locale: 'en_US',
    siteName: 'AREV',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={organizationNode()} />
        {children}
        <AtlasWidget />
      </body>
    </html>
  )
}

import { Footer } from '@/components/Footer'
import { HomeView } from '@/components/HomeView'
import { SiteHeader } from '@/components/SiteHeader'
import { JsonLd } from '@/components/ui'
import { organizationNode, websiteNode } from '@/lib/seo/schema'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: { absolute: 'AREV — Armenia, beyond the familiar.' },
  description: 'A slow editorial guide to towns, monasteries, kitchens, and highland roads in Armenia.',
  alternates: {
    canonical: '/',
    languages: {
      en: '/en',
      am: '/am',
      ru: '/ru',
    },
  },
}

export default function RootHome() {
  return (
    <>
      <JsonLd data={websiteNode()} />
      <JsonLd data={organizationNode()} />
      <SiteHeader lang="en" />
      <HomeView lang="en" />
      <Footer lang="en" />
    </>
  )
}

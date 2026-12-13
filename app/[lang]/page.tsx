import { HomeView } from '@/components/HomeView'
import { JsonLd } from '@/components/ui'
import { isLang } from '@/lib/i18n'
import { websiteNode } from '@/lib/seo/schema'
import { siteUrl } from '@/lib/site'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  if (!isLang(params.lang)) return {}
  const base = siteUrl()
  return {
    title: { absolute: 'AREV — Armenia, beyond the familiar.' },
    description: 'A slow editorial guide to towns, monasteries, kitchens, and highland roads in Armenia.',
    alternates: {
      canonical: `${base}/${params.lang}`,
      languages: {
        en: `${base}/en`,
        hy: `${base}/hy`,
        ru: `${base}/ru`,
        'x-default': `${base}/`,
      },
    },
  }
}

export default function LocaleHome({ params }: { params: { lang: string } }) {
  if (!isLang(params.lang)) notFound()
  return (
    <>
      <JsonLd data={websiteNode()} />
      <HomeView lang={params.lang} />
    </>
  )
}

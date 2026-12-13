import DestinationPage, { generateMetadata as destinationMetadata } from '@/app/[lang]/destinations/[slug]/page'
import type { Metadata } from 'next'

export function generateMetadata({ params }: { params: { lang: string; slug: string } }): Metadata {
  return destinationMetadata({ params })
}

export default function LegacyPlacePage({ params }: { params: { lang: string; slug: string } }) {
  return <DestinationPage params={params} />
}

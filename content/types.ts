import type { Lang, L10n } from '@/lib/i18n'

export type Destination = {
  slug: string
  region: string
  kind: 'city' | 'town' | 'village' | 'resort'
  image: string
  gallery: string[]
  lat: number
  lng: number
  title: L10n
  summary: L10n
  body: Record<Lang, string[]>
  things: Record<Lang, string[]>
  season: L10n
  nearby: string[]
  landmarks: string[]
  articles: string[]
}

export type Landmark = {
  slug: string
  region: string
  image: string
  gallery: string[]
  lat: number
  lng: number
  title: L10n
  summary: L10n
  context: L10n
  body: Record<Lang, string[]>
  destinations: string[]
  nearby: string[]
  articles: string[]
}

export type ArticleSection = {
  id: string
  heading: L10n
  paragraphs: Record<Lang, string[]>
}

export type Article = {
  slug: string
  status: 'published' | 'live'
  category: string
  tags: string[]
  author: string
  published: string
  updated: string
  image: string
  title: L10n
  summary: L10n
  sections: ArticleSection[]
  related: string[]
}

export type Region = {
  slug: string
  image: string
  title: L10n
  summary: L10n
  body: Record<Lang, string[]>
  destinations: string[]
  landmarks: string[]
  experiences: string[]
  itineraries: string[]
  articles: string[]
}

export type Experience = {
  slug: string
  category: keyof typeof import('@/content/strings').strings.categories
  image: string
  gallery: string[]
  title: L10n
  summary: L10n
  body: Record<Lang, string[]>
  places: string[]
  articles: string[]
}

export type ItineraryDay = {
  title: L10n
  text: L10n
  places: string[]
}

export type Itinerary = {
  slug: string
  pace: 'day' | 'weekend' | 'multi'
  image: string
  title: L10n
  summary: L10n
  body: Record<Lang, string[]>
  days: ItineraryDay[]
}

export type Author = {
  slug: string
  name: L10n
  role: L10n
  bio: L10n
}

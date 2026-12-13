import { articles } from '@/content/articles'
import { authors } from '@/content/authors'
import { destinations } from '@/content/destinations'
import { experiences } from '@/content/experiences'
import { itineraries } from '@/content/itineraries'
import { landmarks } from '@/content/landmarks'
import { regions } from '@/content/regions'
import { strings } from '@/content/strings'
import type { Article, Author, Destination, Experience, Itinerary, Landmark, Region } from '@/content/types'
import { blocks, tx, type Lang } from '@/lib/i18n'

export { articles, authors, destinations, experiences, itineraries, landmarks, regions, strings }

export const legacyGuides = [
  'tavush-intro',
  'sevan-old',
  'yerevan-basics',
  'syunik-2019',
  'lori-notes',
]

export function bySlug<T extends { slug: string }>(list: T[], slug: string) {
  return list.find((item) => item.slug === slug)
}

export function destinationBySlug(slug: string) {
  return bySlug(destinations, slug)
}

export function landmarkBySlug(slug: string) {
  return bySlug(landmarks, slug)
}

export function regionBySlug(slug: string) {
  return bySlug(regions, slug)
}

export function articleBySlug(slug: string) {
  return bySlug(articles, slug)
}

export function experienceBySlug(slug: string) {
  return bySlug(experiences, slug)
}

export function itineraryBySlug(slug: string) {
  return bySlug(itineraries, slug)
}

export function authorBySlug(slug: string) {
  return bySlug(authors, slug)
}

export function publishedArticles() {
  return articles
    .filter((article) => article.status === 'published')
    .slice()
    .sort((a, b) => (a.published < b.published ? 1 : -1))
}

export function articlesByCategory(category: string) {
  return publishedArticles().filter((article) => article.category === category)
}

export function articlesByTag(tag: string) {
  return publishedArticles().filter((article) => article.tags.includes(tag))
}

export function articlesByAuthor(author: string) {
  return publishedArticles().filter((article) => article.author === author)
}

export function allTags() {
  return Array.from(new Set(publishedArticles().flatMap((article) => article.tags))).sort()
}

export function allCategories() {
  return Array.from(new Set(publishedArticles().map((article) => article.category)))
}

export function pickMany<T extends { slug: string }>(list: T[], slugs: string[]) {
  return slugs.map((slug) => bySlug(list, slug)).filter((item): item is T => Boolean(item))
}

export type ListingQuery = {
  region?: string
  kind?: string
  sort?: string
  q?: string
  page?: number
}

export function filterDestinations(query: ListingQuery, lang: Lang) {
  let rows = destinations.slice()
  if (query.region) rows = rows.filter((item) => item.region === query.region)
  if (query.kind) rows = rows.filter((item) => item.kind === query.kind)
  if (query.q) {
    const needle = query.q.toLowerCase()
    rows = rows.filter((item) => haystack(item, lang).includes(needle))
  }
  if (query.sort === 'name') {
    rows.sort((a, b) => tx(a.title, lang).localeCompare(tx(b.title, lang), lang === 'hy' ? 'am' : lang))
  } else if (query.sort === 'region') {
    rows.sort((a, b) => a.region.localeCompare(b.region))
  }
  return rows
}

function haystack(item: Destination, lang: Lang) {
  return [tx(item.title, lang), tx(item.summary, lang), blocks(item.body, lang).join(' ')].join(' ').toLowerCase()
}

export type SearchGroup = 'destinations' | 'landmarks' | 'regions' | 'journal' | 'experiences' | 'itineraries'

export type SearchHit = {
  type: SearchGroup
  href: string
  title: string
  summary: string
}

export function searchAll(query: string, lang: Lang): SearchHit[] {
  const needle = query.trim().toLowerCase()
  if (!needle) return []
  const hits: SearchHit[] = []
  const consider = (type: SearchGroup, href: string, title: string, summary: string, extra = '') => {
    const blob = `${title} ${summary} ${extra}`.toLowerCase()
    if (blob.includes(needle)) hits.push({ type, href, title, summary })
  }
  destinations.forEach((item) => {
    consider('destinations', `/${lang}/destinations/${item.slug}`, tx(item.title, lang), tx(item.summary, lang), blocks(item.body, lang).join(' '))
  })
  landmarks.forEach((item) => {
    consider('landmarks', `/${lang}/landmarks/${item.slug}`, tx(item.title, lang), tx(item.summary, lang), blocks(item.body, lang).join(' '))
  })
  regions.forEach((item) => {
    consider('regions', `/${lang}/regions/${item.slug}`, tx(item.title, lang), tx(item.summary, lang))
  })
  publishedArticles().forEach((item) => {
    consider('journal', `/${lang}/journal/${item.slug}`, tx(item.title, lang), tx(item.summary, lang))
  })
  experiences.forEach((item) => {
    consider('experiences', `/${lang}/experiences/${item.slug}`, tx(item.title, lang), tx(item.summary, lang))
  })
  itineraries.forEach((item) => {
    consider('itineraries', `/${lang}/itineraries/${item.slug}`, tx(item.title, lang), tx(item.summary, lang))
  })
  return hits
}

export function pageSlice<T>(items: T[], page: number, size: number) {
  const total = Math.max(1, Math.ceil(items.length / size))
  const current = Math.min(Math.max(page, 1), total)
  const start = (current - 1) * size
  return { items: items.slice(start, start + size), page: current, pages: total, totalCount: items.length }
}

export type Resolved = Destination | Landmark | Region | Article | Experience | Itinerary | Author

import { strings } from '@/content/strings'
import {
  destinationBySlug,
  experienceBySlug,
  itineraryBySlug,
  landmarkBySlug,
  regionBySlug,
  articleBySlug,
} from '@/lib/content'
import { blocks, isLang, tx, type Lang } from '@/lib/i18n'
import { regionMetadata } from '@/lib/seo/metadata'
import { JsonLd } from '@/components/ui'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

export function generateMetadata({ params }: { params: { lang: string; slug: string } }): Metadata {
  if (!isLang(params.lang)) return {}
  const region = regionBySlug(params.slug)
  if (!region) return {}
  return regionMetadata({ lang: params.lang, slug: region.slug, description: tx(region.summary, params.lang) })
}

export default function RegionPage({ params }: { params: { lang: string; slug: string } }) {
  if (!isLang(params.lang)) notFound()
  const lang = params.lang as Lang
  const region = regionBySlug(params.slug)
  if (!region) notFound()
  const places = region.destinations.map((slug) => destinationBySlug(slug)).filter(Boolean)
  const marks = region.landmarks.map((slug) => landmarkBySlug(slug)).filter(Boolean)
  const trips = region.experiences.map((slug) => experienceBySlug(slug)).filter(Boolean)
  const routes = region.itineraries.map((slug) => itineraryBySlug(slug)).filter(Boolean)
  const stories = region.articles.map((slug) => articleBySlug(slug)).filter(Boolean)
  return (
    <div className="region-page mx-auto max-w-page px-5 py-12">
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'TouristDestination',
        name: tx(region.title, lang),
        description: tx(region.summary, lang),
        geo: '40.2, 44.5',
        containsPlace: region.destinations,
      }} />
      <p className="kicker">{tx(strings.regionsTitle, lang)}</p>
      <h1 className="mt-3 font-serif text-6xl text-forest">{tx(region.title, lang)}</h1>
      <img src={`/images/${region.image}`} alt="" className="mt-8 h-[460px] w-full object-cover" />
      <p className="pull mt-8 max-w-3xl text-3xl">{tx(region.summary, lang)}</p>
      {blocks(region.body, lang).map((paragraph) => (
        <p key={paragraph.slice(0, 18)} className="prose-measure mt-5 text-lg leading-8">{paragraph}</p>
      ))}
      <section className="mt-12">
        <h2 className="font-serif text-4xl text-forest">{tx(strings.nav.destinations, lang)}</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {places.map((place) => place && (
            <a key={place.slug} href={`/${lang}/destinations/${place.slug}`} className="border border-stone p-4 hover:border-forest">
              <span className="font-serif text-3xl text-forest">{tx(place.title, lang)}</span>
              <p className="mt-2 text-sm leading-6">{tx(place.summary, lang)}</p>
            </a>
          ))}
        </div>
      </section>
      {marks.length > 0 && (
        <section className="mt-12">
          <h2 className="font-serif text-4xl text-forest">{tx(strings.landmarksTitle, lang)}</h2>
          <ul className="mt-4 space-y-2">
            {marks.map((item) => item && (
              <li key={item.slug}><a href={`/${lang}/landmarks/${item.slug}`} className="text-lg hover:text-terra">{tx(item.title, lang)}</a></li>
            ))}
          </ul>
        </section>
      )}
      <section className="mt-12 grid gap-8 md:grid-cols-2">
        <div>
          <h2 className="font-serif text-3xl text-forest">{tx(strings.experiencesTitle, lang)}</h2>
          <ul className="mt-3 space-y-2">
            {trips.map((item) => item && <li key={item.slug}><a href={`/${lang}/experiences/${item.slug}`}>{tx(item.title, lang)}</a></li>)}
          </ul>
        </div>
        <div>
          <h2 className="font-serif text-3xl text-forest">{tx(strings.itinerariesTitle, lang)}</h2>
          <ul className="mt-3 space-y-2">
            {routes.map((item) => item && <li key={item.slug}><a href={`/${lang}/itineraries/${item.slug}`}>{tx(item.title, lang)}</a></li>)}
          </ul>
        </div>
      </section>
      {stories.length > 0 && (
        <section className="mt-12">
          <h2 className="font-serif text-3xl text-forest">{tx(strings.journalTitle, lang)}</h2>
          <ul className="mt-3 space-y-2">
            {stories.map((item) => item && <li key={item.slug}><a href={`/${lang}/journal/${item.slug}`}>{tx(item.title, lang)}</a></li>)}
          </ul>
        </section>
      )}
    </div>
  )
}

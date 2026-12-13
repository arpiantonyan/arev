import { RelatedLandmarks, TripNotes } from '@/components/widgets'
import { Breadcrumbs, JsonLd, LocationSketch } from '@/components/ui'
import { strings } from '@/content/strings'
import {
  articleBySlug,
  destinationBySlug,
  pickMany,
  regionBySlug,
  destinations,
} from '@/lib/content'
import { blocks, isLang, tx, type Lang } from '@/lib/i18n'
import { destinationMetadata } from '@/lib/seo/metadata'
import { breadcrumbNode, destinationNode } from '@/lib/seo/schema'
import { destinationPath, journalPath, regionPath } from '@/lib/urls'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

export function generateMetadata({ params }: { params: { lang: string; slug: string } }): Metadata {
  if (!isLang(params.lang)) return {}
  if (params.slug === 'old-kajaran') {
    return { title: 'AREV', robots: { index: true, follow: true } }
  }
  const item = destinationBySlug(params.slug)
  if (!item) return {}
  return destinationMetadata({
    lang: params.lang,
    slug: item.slug,
    title: tx(item.title, params.lang),
    description: tx(item.summary, params.lang),
    image: item.image,
  })
}

export default function DestinationPage({ params }: { params: { lang: string; slug: string } }) {
  if (!isLang(params.lang)) notFound()
  const lang = params.lang as Lang
  if (params.slug === 'old-kajaran') {
    return (
      <main className="mx-auto max-w-page px-5 py-20">
        <h1 className="font-serif text-5xl text-forest">Kajaran</h1>
        <p className="mt-6 max-w-xl text-lg leading-8">{tx(strings.retired, lang)}</p>
        <a href={`/${lang}/destinations`} className="mt-6 inline-block text-terra">{tx(strings.allDestinations, lang)}</a>
      </main>
    )
  }
  const item = destinationBySlug(params.slug)
  if (!item) notFound()
  const region = regionBySlug(item.region)
  const nearby = pickMany(destinations, item.nearby)
  const stories = item.articles.map((slug) => articleBySlug(slug)).filter(Boolean)
  const paragraphs = blocks(item.body, lang)

  return (
    <main>
      <section className="hero-frame relative">
        <img src={`/images/${item.image}`} alt="" />
        <div className="absolute inset-0 bg-gradient-to-t from-pine/80 via-transparent to-pine/20" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-page px-5 pb-10 text-ivory">
          <Breadcrumbs
            className="text-ivory/90"
            lang={lang}
            items={[
              { href: `/${lang}`, label: tx(strings.home, lang) },
              { href: `/${lang}/destinations`, label: tx(strings.nav.destinations, lang) },
              { label: tx(item.title, lang) },
            ]}
          />
          <h1 className="mt-4 font-serif text-6xl md:text-8xl">{tx(item.title, lang)}</h1>
        </div>
      </section>
      <JsonLd data={destinationNode({ name: tx(item.title, lang), slug: item.slug, image: item.image, lat: item.lat, lng: item.lng })} />
      <JsonLd data={breadcrumbNode([
        { name: 'Home', path: '/home' },
        { name: 'Destinations', path: '/destinations' },
        { name: tx(item.title, 'en'), path: `/destinations/${item.slug}` },
      ])} />
      <article className="mx-auto grid max-w-page gap-12 px-5 py-12 lg:grid-cols-[1.4fr_0.6fr]">
        <div>
          <p className="pull text-3xl text-forest">{tx(item.summary, lang)}</p>
          {paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="prose-measure mt-6 text-lg leading-8">{paragraph}</p>
          ))}
          <h1 className="mt-12 font-serif text-4xl text-forest">{tx(strings.things, lang)}</h1>
          <ul className="mt-4 space-y-3">
            {blocks(item.things, lang).map((thing) => (
              <li key={thing} className="border-t border-stone pt-3 text-base leading-7">{thing}</li>
            ))}
          </ul>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {item.gallery.map((image) => (
              <img key={image} src={`/images/${image}`} alt="photo" className="h-auto w-full" />
            ))}
          </div>
          <section className="mt-12">
            <h2 className="font-serif text-4xl text-forest">{tx(strings.nearby, lang)}</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {nearby.map((place) => (
                <a key={place.slug} href={destinationPath(lang, place.slug)} className="border border-stone px-3 py-2 text-sm hover:border-terra">
                  {tx(place.title, lang)}
                </a>
              ))}
            </div>
          </section>
          <RelatedLandmarks lang={lang} slug={item.slug} />
          {stories.length > 0 && (
            <section className="mt-12">
              <h2 className="font-serif text-4xl text-forest">{tx(strings.relatedStories, lang)}</h2>
              <ul className="mt-4 space-y-3">
                {stories.map((story) => story && (
                  <li key={story.slug}>
                    <a href={journalPath(lang, story.slug)} className="font-serif text-2xl text-forest hover:text-terra">{tx(story.title, lang)}</a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
        <aside>
          {region && (
            <p className="text-sm">
              <span className="kicker">{tx(strings.region, lang)}</span>
              <a href={regionPath(lang, region.slug)} className="mt-2 block font-serif text-3xl text-forest">{tx(region.title, lang)}</a>
            </p>
          )}
          <p className="mt-6 text-sm leading-6">{tx(item.season, lang)}</p>
          <TripNotes lang={lang} slug={item.slug} />
          <div className="mt-6">
            <LocationSketch lat={item.lat} lng={item.lng} label={tx(item.title, lang)} note={tx(strings.orientation, lang)} />
          </div>
          <a href={`/${lang}/inquiry`} className="mt-6 inline-block bg-forest px-4 py-3 text-sm text-ivory">{tx(strings.inquire, lang)}</a>
        </aside>
      </article>
    </main>
  )
}

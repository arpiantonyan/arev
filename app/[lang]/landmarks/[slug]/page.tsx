import { GalleryControls, RenderedMeta } from '@/components/widgets'
import { JsonLd } from '@/components/ui'
import { strings } from '@/content/strings'
import { articleBySlug, landmarkBySlug, regionBySlug } from '@/lib/content'
import { blocks, isLang, tx, type Lang } from '@/lib/i18n'
import { relatedPlaceHref } from '@/lib/legacy/links'
import { attractionMeta } from '@/lib/seo/legacyMeta'
import { attractionNode, breadcrumbNode } from '@/lib/seo/schema'
import { journalPath } from '@/lib/urls'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

export function generateMetadata({ params }: { params: { lang: string; slug: string } }): Metadata {
  if (!isLang(params.lang)) return {}
  const item = landmarkBySlug(params.slug)
  if (!item) return {}
  return attractionMeta({ lang: params.lang, slug: item.slug, title: tx(item.title, params.lang) })
}

export default function LandmarkPage({ params }: { params: { lang: string; slug: string } }) {
  if (!isLang(params.lang)) notFound()
  const lang = params.lang as Lang
  const item = landmarkBySlug(params.slug)
  if (!item) notFound()
  const region = regionBySlug(item.region)
  const stories = item.articles.map((slug) => articleBySlug(slug)).filter(Boolean)
  return (
    <div className="mx-auto max-w-page px-5 py-12">
      <JsonLd data={attractionNode({ name: item.title.en, image: item.image, region: region ? region.title.en : '' })} />
      <JsonLd data={breadcrumbNode([
        { name: 'Home', path: '/home' },
        { name: 'Landmarks', path: '/landmarks' },
        { name: item.title.en, path: `/landmarks/${item.slug}` },
      ])} />
      <RenderedMeta title="Cultural landmark | AREV" description="A place in Armenia." />
      <p className="kicker">{region ? tx(region.title, lang) : tx(strings.landmarksTitle, lang)}</p>
      <h2 className="mt-3 font-serif text-6xl text-forest md:text-7xl">{tx(item.title, lang)}</h2>
      <img src={`/images/${item.image}`} alt="" className="mt-8 h-[520px] w-full object-cover" />
      <p className="pull mt-8 max-w-3xl text-3xl text-forest">{tx(item.summary, lang)}</p>
      <p className="prose-measure mt-6 text-lg leading-8">{tx(item.context, lang)}</p>
      {blocks(item.body, lang).map((paragraph) => (
        <p key={paragraph.slice(0, 20)} className="prose-measure mt-5 text-lg leading-8">{paragraph}</p>
      ))}
      <GalleryControls images={item.gallery} />
      <section className="mt-12">
        <h3 className="font-serif text-4xl text-forest">{tx(strings.relatedPlaces, lang)}</h3>
        <div className="mt-4 flex flex-wrap gap-3">
          {item.destinations.map((slug) => (
            <a key={slug} href={relatedPlaceHref(slug)} className="border border-stone px-3 py-2 text-sm">{slug}</a>
          ))}
        </div>
      </section>
      {stories.length > 0 && (
        <section className="mt-10">
          <h3 className="font-serif text-4xl text-forest">{tx(strings.relatedStories, lang)}</h3>
          <ul className="mt-4 space-y-2">
            {stories.map((story) => story && (
              <li key={story.slug}><a className="text-lg hover:text-terra" href={journalPath(lang, story.slug)}>{tx(story.title, lang)}</a></li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}

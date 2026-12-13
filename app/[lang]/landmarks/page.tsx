import { Pager, PlaceCard } from '@/components/ui'
import { strings } from '@/content/strings'
import { landmarks, pageSlice } from '@/lib/content'
import { isLang, tx, type Lang } from '@/lib/i18n'
import { pageNumber } from '@/lib/query'
import { landmarkPath } from '@/lib/urls'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  if (!isLang(params.lang)) return {}
  return {
    title: tx(strings.nav.landmarks, params.lang),
    description: tx(strings.homeLead, params.lang),
  }
}

export default function LandmarksPage({
  params,
  searchParams,
}: {
  params: { lang: string }
  searchParams: Record<string, string | string[] | undefined>
}) {
  if (!isLang(params.lang)) notFound()
  const lang = params.lang as Lang
  const slice = pageSlice(landmarks, pageNumber(searchParams.page), 8)
  return (
    <main className="mx-auto max-w-page px-5 py-12">
      <p className="kicker">{tx(strings.landmarksTitle, lang)}</p>
      <h1 className="mt-2 font-serif text-6xl text-forest">{tx(strings.allLandmarks, lang)}</h1>
      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {slice.items.map((item) => (
          <PlaceCard key={item.slug} href={landmarkPath(lang, item.slug)} image={item.image} title={tx(item.title, lang)} summary={tx(item.summary, lang)} />
        ))}
      </div>
      <Pager base={`/${lang}/landmarks`} page={slice.page} pages={slice.pages} query={{}} />
    </main>
  )
}

import { PlaceCard, Pager } from '@/components/ui'
import { strings } from '@/content/strings'
import { regions } from '@/content/regions'
import { filterDestinations, pageSlice } from '@/lib/content'
import { isLang, tx, type Lang } from '@/lib/i18n'
import { one, pageNumber } from '@/lib/query'
import { listingCanonical } from '@/lib/seo/metadata'
import { destinationPath } from '@/lib/urls'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

const kinds = ['city', 'town', 'village', 'resort'] as const

export function generateMetadata({
  params,
  searchParams,
}: {
  params: { lang: string }
  searchParams: Record<string, string | string[] | undefined>
}): Metadata {
  if (!isLang(params.lang)) return {}
  const lang = params.lang
  return {
    title: tx(strings.nav.destinations, lang),
    description: tx(strings.homeLead, lang),
    alternates: {
      canonical: listingCanonical(lang, '/destinations', {
        region: one(searchParams.region),
        kind: one(searchParams.kind),
        sort: one(searchParams.sort),
        q: one(searchParams.q),
      }),
    },
    robots: { index: true, follow: true },
  }
}

export default function DestinationsPage({
  params,
  searchParams,
}: {
  params: { lang: string }
  searchParams: Record<string, string | string[] | undefined>
}) {
  if (!isLang(params.lang)) notFound()
  const lang = params.lang as Lang
  const region = one(searchParams.region)
  const kind = one(searchParams.kind)
  const sort = one(searchParams.sort)
  const q = one(searchParams.q)
  const page = pageNumber(searchParams.page)
  const filtered = filterDestinations({ region, kind, sort, q }, lang)
  const slice = pageSlice(filtered, page, 9)
  const query = { region, kind, sort, q }

  return (
    <main className="mx-auto max-w-page px-5 py-12">
      <p className="kicker">{tx(strings.nav.destinations, lang)}</p>
      <h1 className="mt-2 font-serif text-6xl text-forest">{tx(strings.allDestinations, lang)}</h1>
      <form action={`/${lang}/destinations`} method="get" className="mt-8 grid gap-4 border border-stone bg-white/40 p-4 md:grid-cols-4">
        <label className="grid gap-2 text-sm">
          {tx(strings.filterRegion, lang)}
          <select name="region" defaultValue={region} className="border border-stone bg-ivory px-2 py-2">
            <option value="">{tx(strings.any, lang)}</option>
            {regions.map((item) => (
              <option key={item.slug} value={item.slug}>{tx(item.title, lang)}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-sm">
          {tx(strings.filterKind, lang)}
          <select name="kind" defaultValue={kind} className="border border-stone bg-ivory px-2 py-2">
            <option value="">{tx(strings.any, lang)}</option>
            {kinds.map((item) => (
              <option key={item} value={item}>{tx(strings.kind[item], lang)}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-sm">
          {tx(strings.sort, lang)}
          <select name="sort" defaultValue={sort} className="border border-stone bg-ivory px-2 py-2">
            <option value="">{tx(strings.sortEditorial, lang)}</option>
            <option value="name">{tx(strings.sortName, lang)}</option>
            <option value="region">{tx(strings.sortRegion, lang)}</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm">
          {tx(strings.search, lang)}
          <input name="q" defaultValue={q} className="border border-stone bg-ivory px-2 py-2" />
        </label>
        <button className="bg-forest px-4 py-2 text-sm text-ivory md:col-span-4 md:justify-self-start" type="submit">{tx(strings.explore, lang)}</button>
      </form>
      {slice.totalCount === 0 ? (
        <div className="mt-10">
          <p>{tx(strings.empty, lang)}</p>
          <a href={`/${lang}/destinations`} className="mt-4 inline-block text-terra">{tx(strings.clear, lang)}</a>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {slice.items.map((item) => (
            <PlaceCard
              key={item.slug}
              href={destinationPath(lang, item.slug)}
              image={item.image}
              title={tx(item.title, lang)}
              summary={tx(item.summary, lang)}
              kicker={tx(strings.kind[item.kind], lang)}
            />
          ))}
        </div>
      )}
      <Pager base={`/${lang}/destinations`} page={slice.page} pages={slice.pages} query={query} />
    </main>
  )
}

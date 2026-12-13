import { strings } from '@/content/strings'
import { pageSlice, searchAll, type SearchGroup } from '@/lib/content'
import { isLang, tx, type Lang } from '@/lib/i18n'
import { one, pageNumber } from '@/lib/query'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

const order: SearchGroup[] = ['destinations', 'landmarks', 'regions', 'journal', 'experiences', 'itineraries']

export function generateMetadata({
  params,
  searchParams,
}: {
  params: { lang: string }
  searchParams: Record<string, string | string[] | undefined>
}): Metadata {
  if (!isLang(params.lang)) return {}
  const q = one(searchParams.q)
  return {
    title: q ? `${tx(strings.search, params.lang)}: ${q}` : tx(strings.search, params.lang),
    robots: { index: true, follow: true },
  }
}

export default function SearchPage({
  params,
  searchParams,
}: {
  params: { lang: string }
  searchParams: Record<string, string | string[] | undefined>
}) {
  if (!isLang(params.lang)) notFound()
  const lang = params.lang as Lang
  const q = one(searchParams.q)
  const type = one(searchParams.type) as SearchGroup | ''
  const hits = searchAll(q, lang).filter((hit) => !type || hit.type === type)
  const slice = pageSlice(hits, pageNumber(searchParams.page), 12)
  const groups = order.map((key) => ({ key, items: slice.items.filter((hit) => hit.type === key) })).filter((group) => group.items.length)
  return (
    <main className="mx-auto max-w-page px-5 py-12">
      <h1 className="font-serif text-6xl text-forest">{tx(strings.search, lang)}</h1>
      <form action={`/${lang}/search`} method="get" className="mt-6 flex max-w-xl gap-2">
        <input name="q" defaultValue={q} placeholder={tx(strings.searchPlaceholder, lang)} className="w-full border border-stone bg-white px-3 py-3" />
        <button className="bg-forest px-4 text-sm text-ivory" type="submit">{tx(strings.search, lang)}</button>
      </form>
      {!q && <p className="mt-8 text-lg">{tx(strings.homeLead, lang)}</p>}
      {q && slice.totalCount === 0 && <p className="mt-8">{tx(strings.noResults, lang)}</p>}
      <div className="mt-10 space-y-10">
        {groups.map((group) => (
          <section key={group.key}>
            <h2 className="font-serif text-3xl text-forest">{tx(strings.nav[group.key === 'journal' ? 'journal' : group.key], lang)}</h2>
            <ul className="mt-4 space-y-4">
              {group.items.map((hit) => (
                <li key={hit.href}>
                  <a href={hit.href} className="font-serif text-2xl text-forest hover:text-terra">{hit.title}</a>
                  <p className="text-sm leading-6">{hit.summary}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      {slice.pages > 1 && (
        <nav className="mt-8 flex gap-2">
          {Array.from({ length: slice.pages }, (_, index) => index + 1).map((number) => (
            <a key={number} className="border border-stone px-3 py-2" href={`/${lang}/search?q=${encodeURIComponent(q)}&page=${number}${type ? `&type=${type}` : ''}`}>{number}</a>
          ))}
        </nav>
      )}
    </main>
  )
}

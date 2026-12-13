import { EditorsPicks, JournalPager } from '@/components/widgets'
import { strings } from '@/content/strings'
import { allCategories, authors, pageSlice, publishedArticles } from '@/lib/content'
import { formatDate } from '@/lib/format'
import { isLang, tx, type Lang } from '@/lib/i18n'
import { pageNumber } from '@/lib/query'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  if (!isLang(params.lang)) return {}
  return {
    title: { absolute: `${tx(strings.journalTitle, params.lang)} | AREV Journal` },
    description: tx(strings.homeLead, params.lang),
  }
}

export default function JournalPage({
  params,
  searchParams,
}: {
  params: { lang: string }
  searchParams: Record<string, string | string[] | undefined>
}) {
  if (!isLang(params.lang)) notFound()
  const lang = params.lang as Lang
  const slice = pageSlice(publishedArticles(), pageNumber(searchParams.page), 6)
  return (
    <main className="mx-auto max-w-page px-5 py-12">
      <p className="kicker">{tx(strings.journalTitle, lang)}</p>
      <h1 className="mt-2 font-serif text-6xl text-forest">{tx(strings.allStories, lang)}</h1>
      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        {allCategories().map((category) => (
          <a key={category} href={`/${lang}/journal/category/${category}`} className="border border-stone px-3 py-1 hover:border-forest">
            {tx(strings.categories[category as keyof typeof strings.categories], lang)}
          </a>
        ))}
      </div>
      <div className="mt-10 grid gap-10 md:grid-cols-[1.4fr_0.6fr]">
        <div className="space-y-10">
          {slice.items.map((article) => {
            const author = authors.find((item) => item.slug === article.author)
            return (
              <article key={article.slug} className="border-t border-stone pt-6">
                <p className="kicker">{formatDate(article.published, lang)}</p>
                <h2 className="mt-2 font-serif text-4xl text-forest">
                  <a href={`/${lang}/journal/${article.slug}`}>{tx(article.title, lang)}</a>
                </h2>
                <p className="mt-3 text-base leading-7">{tx(article.summary, lang)}</p>
                {author && <p className="mt-2 text-sm">{tx(author.name, lang)}</p>}
              </article>
            )
          })}
          <JournalPager lang={lang} page={slice.page} pages={slice.pages} />
        </div>
        <EditorsPicks lang={lang} />
      </div>
    </main>
  )
}

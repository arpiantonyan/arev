import { strings } from '@/content/strings'
import { articlesByCategory } from '@/lib/content'
import { isLang, tx, type Lang } from '@/lib/i18n'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

export function generateMetadata({ params }: { params: { lang: string; category: string } }): Metadata {
  if (!isLang(params.lang)) return {}
  const label = strings.categories[params.category as keyof typeof strings.categories]
  return {
    title: label ? tx(label, params.lang) : params.category,
    robots: params.category === 'field-notes' ? { index: false, follow: true } : { index: true, follow: true },
  }
}

export default function CategoryPage({ params }: { params: { lang: string; category: string } }) {
  if (!isLang(params.lang)) notFound()
  const lang = params.lang as Lang
  const label = strings.categories[params.category as keyof typeof strings.categories]
  if (!label) notFound()
  const stories = articlesByCategory(params.category)
  return (
    <main className="mx-auto max-w-page px-5 py-12">
      <p className="kicker">{tx(strings.category, lang)}</p>
      <h1 className="mt-2 font-serif text-6xl text-forest">{tx(label, lang)}</h1>
      <ul className="mt-8 space-y-6">
        {stories.map((article) => (
          <li key={article.slug}>
            <a href={`/${lang}/journal/${article.slug}`} className="font-serif text-3xl text-forest hover:text-terra">{tx(article.title, lang)}</a>
            <p className="mt-2 text-sm leading-6">{tx(article.summary, lang)}</p>
          </li>
        ))}
      </ul>
    </main>
  )
}

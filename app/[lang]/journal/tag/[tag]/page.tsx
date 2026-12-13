import { strings } from '@/content/strings'
import { articlesByTag } from '@/lib/content'
import { isLang, tx, type Lang } from '@/lib/i18n'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

export function generateMetadata({ params }: { params: { lang: string; tag: string } }): Metadata {
  if (!isLang(params.lang)) return {}
  return { title: `#${params.tag}`, robots: { index: true, follow: true } }
}

export default function TagPage({ params }: { params: { lang: string; tag: string } }) {
  if (!isLang(params.lang)) notFound()
  const lang = params.lang as Lang
  const stories = articlesByTag(params.tag)
  if (!stories.length) notFound()
  return (
    <main className="mx-auto max-w-page px-5 py-12">
      <p className="kicker">{tx(strings.tags, lang)}</p>
      <h1 className="mt-2 font-serif text-6xl text-forest">{params.tag}</h1>
      <ul className="mt-8 space-y-5">
        {stories.map((article) => (
          <li key={article.slug}><a className="font-serif text-3xl text-forest" href={`/${lang}/journal/${article.slug}`}>{tx(article.title, lang)}</a></li>
        ))}
      </ul>
    </main>
  )
}

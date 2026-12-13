import { strings } from '@/content/strings'
import { articlesByAuthor, authorBySlug } from '@/lib/content'
import { isLang, tx, type Lang } from '@/lib/i18n'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

export function generateMetadata({ params }: { params: { lang: string; author: string } }): Metadata {
  const person = authorBySlug(params.author)
  if (!person || !isLang(params.lang)) return {}
  return { title: tx(person.name, params.lang) }
}

export default function AuthorPage({ params }: { params: { lang: string; author: string } }) {
  if (!isLang(params.lang)) notFound()
  const lang = params.lang as Lang
  const person = authorBySlug(params.author)
  if (!person) notFound()
  const stories = articlesByAuthor(person.slug)
  return (
    <main className="mx-auto max-w-page px-5 py-12">
      <p className="kicker">{tx(person.role, lang)}</p>
      <h1 className="mt-2 font-serif text-6xl text-forest">{tx(person.name, lang)}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8">{tx(person.bio, lang)}</p>
      <h2 className="mt-10 font-serif text-3xl">{tx(strings.journalTitle, lang)}</h2>
      <ul className="mt-4 space-y-3">
        {stories.map((article) => (
          <li key={article.slug}><a href={`/${lang}/journal/${article.slug}`} className="text-lg hover:text-terra">{tx(article.title, lang)}</a></li>
        ))}
      </ul>
    </main>
  )
}

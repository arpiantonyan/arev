import { LoadMoreExperiences } from '@/components/widgets'
import { strings } from '@/content/strings'
import { experiences } from '@/content/experiences'
import { isLang, tx, type Lang } from '@/lib/i18n'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  if (!isLang(params.lang)) return {}
  return { title: `${tx(strings.experiencesTitle, 'en')} in Armenia | AREV` }
}

export default function ExperiencesPage({ params }: { params: { lang: string } }) {
  if (!isLang(params.lang)) notFound()
  const lang = params.lang as Lang
  const first = experiences.slice(0, 6)
  return (
    <main className="mx-auto max-w-page px-5 py-12">
      <h1 className="font-serif text-6xl text-forest">{tx(strings.experiencesTitle, lang)}</h1>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {first.map((item) => (
          <a key={item.slug} href={`/${lang}/experiences/${item.slug}`}>
            <img src={`/images/${item.image}`} alt={tx(item.title, lang)} className="h-52 w-full object-cover" />
            <p className="kicker mt-3">{tx(strings.categories[item.category], lang)}</p>
            <h2 className="mt-2 font-serif text-3xl text-forest">{tx(item.title, lang)}</h2>
          </a>
        ))}
      </div>
      <LoadMoreExperiences lang={lang} shown={6} />
    </main>
  )
}

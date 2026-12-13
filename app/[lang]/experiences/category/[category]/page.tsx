import { strings } from '@/content/strings'
import { experiences } from '@/content/experiences'
import { isLang, tx, type Lang } from '@/lib/i18n'
import { notFound } from 'next/navigation'

export default function ExperienceCategoryPage({ params }: { params: { lang: string; category: string } }) {
  if (!isLang(params.lang)) notFound()
  const lang = params.lang as Lang
  const label = strings.categories[params.category as keyof typeof strings.categories]
  if (!label) notFound()
  const rows = experiences.filter((item) => item.category === params.category)
  if (!rows.length) notFound()
  return (
    <main className="mx-auto max-w-page px-5 py-12">
      <h1 className="font-serif text-6xl text-forest">{tx(label, lang)}</h1>
      <ul className="mt-8 space-y-4">
        {rows.map((item) => (
          <li key={item.slug}><a className="font-serif text-3xl text-forest" href={`/${lang}/experiences/${item.slug}`}>{tx(item.title, lang)}</a></li>
        ))}
      </ul>
    </main>
  )
}

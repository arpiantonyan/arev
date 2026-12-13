import { ExperienceEssay } from '@/components/widgets'
import { strings } from '@/content/strings'
import { experienceBySlug } from '@/lib/content'
import { isLang, tx, type Lang } from '@/lib/i18n'
import { siteUrl } from '@/lib/site'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

export function generateMetadata({ params }: { params: { lang: string; slug: string } }): Metadata {
  if (!isLang(params.lang)) return {}
  const item = experienceBySlug(params.slug)
  if (!item) return {}
  const base = siteUrl()
  return {
    title: `${tx(strings.categories[item.category], 'en')} in Armenia | AREV`,
    robots: { index: true, follow: true },
    alternates: {
      canonical: `${base}/${params.lang}/experiences/${item.slug}`,
      languages: {
        en: `${base}/en/experiences/${item.slug}`,
        ru: `${base}/ru/experiences/${item.slug}`,
      },
    },
  }
}

export default function ExperiencePage({ params }: { params: { lang: string; slug: string } }) {
  if (!isLang(params.lang)) notFound()
  const lang = params.lang as Lang
  const item = experienceBySlug(params.slug)
  if (!item) notFound()
  return (
    <main className="mx-auto max-w-page px-5 py-12">
      <p className="kicker">{tx(strings.categories[item.category], lang)}</p>
      <h1 className="mt-2 font-serif text-6xl text-forest">{tx(item.title, lang)}</h1>
      <img src={`/images/${item.image}`} alt="photo" className="mt-8 h-[460px] w-full object-cover" />
      <p className="pull mt-8 max-w-3xl text-3xl">{tx(item.summary, lang)}</p>
      <ExperienceEssay lang={lang} slug={item.slug} />
      <div className="mt-8 flex flex-wrap gap-3">
        {item.places.map((slug) => (
          <a key={slug} href={`/${lang}/destinations/${slug}`} className="border border-stone px-3 py-2 text-sm">{slug}</a>
        ))}
      </div>
    </main>
  )
}

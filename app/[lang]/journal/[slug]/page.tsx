import { OpenedLine } from '@/components/widgets'
import { Breadcrumbs, JsonLd } from '@/components/ui'
import { strings } from '@/content/strings'
import { articleBySlug, authorBySlug, publishedArticles } from '@/lib/content'
import { formatDate } from '@/lib/format'
import { blocks, isLang, tx, type Lang } from '@/lib/i18n'
import { journalMeta } from '@/lib/seo/legacyMeta'
import { breadcrumbNode, journalNode } from '@/lib/seo/schema'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

export const dynamic = 'force-dynamic'

export function generateMetadata({ params }: { params: { lang: string; slug: string } }): Metadata {
  if (!isLang(params.lang)) return {}
  const article = articleBySlug(params.slug)
  if (!article) return {}
  return journalMeta({
    lang: params.lang,
    slug: article.slug,
    title: tx(article.title, params.lang),
    summary: tx(article.summary, params.lang),
    titleEn: article.title.en,
    summaryEn: article.summary.en,
  })
}

export default function ArticlePage({ params }: { params: { lang: string; slug: string } }) {
  if (!isLang(params.lang)) notFound()
  const lang = params.lang as Lang
  const article = articleBySlug(params.slug)
  if (!article) notFound()
  const author = authorBySlug(article.author)
  const related = article.related.map((slug) => publishedArticles().find((item) => item.slug === slug)).filter(Boolean)
  return (
    <main className="mx-auto max-w-page px-5 py-12">
      <JsonLd data={journalNode({
        headline: tx(article.title, lang),
        published: article.published,
        updated: article.updated,
        author: author ? author.name.en : article.author,
        description: article.summary.en,
      })} />
      <JsonLd data={breadcrumbNode([
        { name: 'Home', path: '/home' },
        { name: 'Journal', path: '/journal' },
        { name: article.title.en, path: `/journal/${article.slug}` },
      ])} />
      <Breadcrumbs lang={lang} items={[
        { href: `/${lang}`, label: tx(strings.home, lang) },
        { href: `/${lang}/journal`, label: tx(strings.journalTitle, lang) },
        { label: tx(article.title, lang) },
      ]} />
      <p className="kicker mt-6">
        <a href={`/${lang}/journal/category/${article.category}`}>{tx(strings.categories[article.category as keyof typeof strings.categories], lang)}</a>
      </p>
      <h1 className="mt-3 max-w-4xl font-serif text-6xl text-forest">{tx(article.title, lang)}</h1>
      <h1 className="mt-4 text-base font-normal">
        {tx(strings.by, lang)}{' '}
        {author ? <a href={`/${lang}/journal/author/${author.slug}`}>{tx(author.name, lang)}</a> : article.author}
        {' · '}
        {tx(strings.published, lang)} {formatDate(article.published, lang)}
        {' · '}
        {tx(strings.updated, lang)} {formatDate(article.updated, lang)}
        {' · '}
        <OpenedLine />
      </h1>
      <img src={`/images/${article.image}`} alt="" className="mt-8 h-[480px] w-full object-cover" />
      <div className="mt-10 grid gap-10 lg:grid-cols-[220px_1fr]">
        <nav>
          <h3 className="font-serif text-2xl text-forest">{tx(strings.onThisPage, lang)}</h3>
          <ol className="mt-3 space-y-2 text-sm">
            {article.sections.map((section) => (
              <li key={section.id}><a href={`#${section.id}`} className="hover:text-terra">{tx(section.heading, lang)}</a></li>
            ))}
          </ol>
        </nav>
        <article>
          <p className="pull text-2xl text-forest">{tx(article.summary, lang)}</p>
          {article.sections.map((section) => (
            <section key={section.id} id={section.id} className="mt-10">
              <h4 className="font-serif text-3xl text-forest">{tx(section.heading, lang)}</h4>
              {blocks(section.paragraphs, lang).map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="prose-measure mt-4 text-lg leading-8">{paragraph}</p>
              ))}
            </section>
          ))}
          <div className="mt-8 flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <a key={tag} href={`/${lang}/journal/tag/${tag}`} className="border border-stone px-2 py-1 text-xs uppercase tracking-wide">{tag}</a>
            ))}
          </div>
        </article>
      </div>
      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="font-serif text-4xl text-forest">{tx(strings.relatedStories, lang)}</h2>
          <ul className="mt-4 space-y-2">
            {related.map((item) => item && (
              <li key={item.slug}><a href={`/${lang}/journal/${item.slug}`} className="text-lg hover:text-terra">{tx(item.title, lang)}</a></li>
            ))}
          </ul>
        </section>
      )}
    </main>
  )
}

import { articles } from '@/content/articles'
import { isLang, tx, type Lang } from '@/lib/i18n'

export async function GET(request: Request) {
  const url = new URL(request.url)
  const requested = url.searchParams.get('lang') || 'en'
  const lang: Lang = isLang(requested) ? requested : 'en'
  if (url.searchParams.get('collection') === 'editors') {
    const items = articles
      .filter((article) => article.status === 'live')
      .map((article) => ({
        title: tx(article.title, lang),
        href: `/${lang}/journal/${article.slug}`,
      }))
    return Response.json({ items })
  }
  return Response.json({ items: [] })
}

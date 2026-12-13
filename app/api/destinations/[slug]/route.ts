import { destinationBySlug } from '@/lib/content'
import { isLang, tx, type Lang } from '@/lib/i18n'

export async function GET(request: Request, { params }: { params: { slug: string } }) {
  const item = destinationBySlug(params.slug)
  if (!item) return Response.json({ error: 'missing' }, { status: 404 })
  const requested = new URL(request.url).searchParams.get('lang') || 'en'
  const lang: Lang = isLang(requested) ? requested : 'en'
  return Response.json({
    slug: item.slug,
    title: tx(item.title, lang),
    summary: tx(item.summary, lang),
    season: tx(item.season, lang),
    body: item.body,
  })
}

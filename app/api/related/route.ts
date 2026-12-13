import { destinationBySlug, landmarkBySlug } from '@/lib/content'
import { isLang, tx, type Lang } from '@/lib/i18n'

export async function GET(request: Request) {
  const url = new URL(request.url)
  const slug = url.searchParams.get('slug') || ''
  const requested = url.searchParams.get('lang') || 'en'
  const lang: Lang = isLang(requested) ? requested : 'en'
  const destination = destinationBySlug(slug)
  const items = (destination?.landmarks || [])
    .map((id) => landmarkBySlug(id))
    .filter((item) => Boolean(item))
    .map((item) => ({
      title: tx(item!.title, lang),
      summary: tx(item!.summary, lang),
      href: `/${lang}/landmarks/${item!.slug}`,
    }))
  return Response.json({ items })
}

import { destinationBySlug, itineraryBySlug } from '@/lib/content'
import { isLang, tx, type Lang } from '@/lib/i18n'

export async function GET(request: Request, { params }: { params: { slug: string } }) {
  const item = itineraryBySlug(params.slug)
  if (!item) return Response.json({ stops: [] }, { status: 404 })
  const requested = new URL(request.url).searchParams.get('lang') || 'en'
  const lang: Lang = isLang(requested) ? requested : 'en'
  const slugs = item.days.flatMap((day) => day.places)
  if (item.slug === 'week-across-armenia') slugs.push('old-kajaran')
  const stops = slugs.map((slug) => {
    const place = destinationBySlug(slug)
    return {
      title: place ? tx(place.title, lang) : slug,
      href: `/${lang}/destinations/${slug}`,
    }
  })
  return Response.json({ stops })
}

import { experienceBySlug } from '@/lib/content'
import { blocks, isLang, type Lang } from '@/lib/i18n'

export async function GET(request: Request, { params }: { params: { slug: string } }) {
  const item = experienceBySlug(params.slug)
  if (!item) return Response.json({ paragraphs: [] }, { status: 404 })
  const requested = new URL(request.url).searchParams.get('lang') || 'en'
  const lang: Lang = isLang(requested) ? requested : 'en'
  return Response.json({ paragraphs: blocks(item.body, lang) })
}

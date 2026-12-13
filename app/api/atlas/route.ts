import { destinations } from '@/content/destinations'

export async function GET() {
  return Response.json({
    places: destinations.map((item) => ({
      slug: item.slug,
      title: item.title.en,
      summary: item.summary,
      body: item.body,
      season: item.season,
    })),
  })
}

import { isLang, type Lang } from '@/lib/i18n'

const notes = {
  en: ['Forest months', 'Lake light', 'Highland water', 'Southern afternoon'],
  hy: ['Անտառային ամիսներ', 'Լճի լույս', 'Բարձրավանդակի ջուր', 'Հարավային կեսօր'],
  ru: ['Лесные месяцы', 'Озёрный свет', 'Высокогорная вода', 'Южный день'],
}

export async function GET(request: Request) {
  const requested = new URL(request.url).searchParams.get('lang') || 'en'
  const lang: Lang = isLang(requested) ? requested : 'en'
  const titles = notes[lang]
  return Response.json({
    items: [
      { title: titles[0], href: `/${lang}/destinations/dilijan` },
      { title: titles[1], href: `/${lang}/destinations/sevan` },
      { title: titles[2], href: '/destinations/jermuk' },
      { title: titles[3], href: `/${lang}/regions/syunik` },
    ],
  })
}

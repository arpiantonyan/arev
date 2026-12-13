import { strings } from '@/content/strings'
import { isLang, tx, type Lang } from '@/lib/i18n'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

const copy = {
  en: [
    'AREV is a fictional editorial desk devoted to the landscapes, towns, kitchens, and stone of Armenia. It is a demonstration publication, built so a reader can move from a capital square to a forest town, a gorge monastery, or a southern orchard without being sold a tour.',
    'The name is the Armenian word for sun. The site keeps three languages because the journeys it describes are read in more than one. Nothing here represents an official tourism office, a church authority, or a travel agency.',
    'The writers on the masthead are characters of the project. Dates, routes, and descriptions are editorial guidance, not timetables, prices, or permissions.',
  ],
  hy: [
    'ԱՐԵՎ-ը հորինված խմբագրական սեղան է՝ նվիրված Հայաստանի բնանկարներին, ավաններին, խոհանոցին և քարին։ Այն ցուցադրական հրատարակություն է, որպեսզի ընթերցողը մայրաքաղաքի հրապարակից հասնի անտառային ավան, կիրճի վանք կամ հարավային այգի՝ առանց տուր գնելու։',
    'Անունը հայերեն արև բառն է։ Կայքը պահում է երեք լեզու, որովհետև նկարագրվող ճամփորդությունները մեկից ավելի լեզվով են կարդացվում։ Այստեղ ոչինչ չի ներկայացնում պաշտոնական զբոսաշրջային գրասենյակ, եկեղեցական մարմին կամ գործակալություն։',
    'Խմբագրակազմի անունները նախագծի կերպարներ են։ Ամսաթվերը, երթուղիներն ու նկարագրությունները խմբագրական ուղեցույց են, ոչ թե ժամանակացույց, գին կամ թույլտվություն։',
  ],
  ru: [
    'AREV — вымышленная редакция, посвящённая пейзажам, городкам, кухне и камню Армении. Это демонстрационное издание: чтобы читатель мог перейти от столичной площади к лесному городку, монастырю в ущелье или южному саду, не покупая тур.',
    'Имя — армянское слово «солнце». Сайт ведётся на трёх языках, потому что описанные поездки читают не на одном. Ничто здесь не представляет официальное туристическое бюро, церковную власть или агентство.',
    'Имена в выходных данных — персонажи проекта. Даты, маршруты и описания — редакционные ориентиры, а не расписания, цены или разрешения.',
  ],
}

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  if (!isLang(params.lang)) return {}
  return { title: tx(strings.about, params.lang), description: copy[params.lang][0] }
}

export default function AboutPage({ params }: { params: { lang: string } }) {
  if (!isLang(params.lang)) notFound()
  const lang = params.lang as Lang
  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <p className="kicker">AREV</p>
      <h1 className="mt-3 font-serif text-6xl text-forest">{tx(strings.about, lang)}</h1>
      {copy[lang].map((paragraph) => (
        <p key={paragraph.slice(0, 16)} className="mt-6 text-lg leading-8">{paragraph}</p>
      ))}
    </main>
  )
}

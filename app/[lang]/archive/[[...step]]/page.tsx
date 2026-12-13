import { isLang, type Lang } from '@/lib/i18n'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

const chain = [
  {
    key: '',
    title: { en: 'Desk archive', hy: 'Խմբագրական արխիվ', ru: 'Редакционный архив' },
    body: {
      en: 'Older folders from the desk, kept in the order they were filed rather than the order of the guide.',
      hy: 'Խմբագրության հին թղթապանակները՝ այն հերթականությամբ, որով արխիվացվել են, ոչ թե ուղեցույցի հերթականությամբ։',
      ru: 'Старые папки редакции, в том порядке, в каком их сдали в архив, а не в порядке путеводителя.',
    },
    next: 'field',
  },
  {
    key: 'field',
    title: { en: 'Field folders', hy: 'Դաշտային թղթապանակներ', ru: 'Полевые папки' },
    body: {
      en: 'Notes that began on the road and were never folded back into a regional chapter.',
      hy: 'Նշումներ, որ սկսվել են ճանապարհին և այդպես էլ չեն մտել տարածաշրջանային գլխի մեջ։',
      ru: 'Заметки, начатые в дороге и так и не вошедшие в региональную главу.',
    },
    next: 'field/south',
  },
  {
    key: 'field/south',
    title: { en: 'Southern folders', hy: 'Հարավային թղթապանակներ', ru: 'Южные папки' },
    body: {
      en: 'The south was filed under several years. This drawer is only the route from the high plateau toward Goris.',
      hy: 'Հարավը մի քանի տարվա տակ է դասվել։ Այս դարակը միայն բարձրավանդակից դեպի Գորիս ճանապարհն է։',
      ru: 'Юг разложен по нескольким годам. В этом ящике только дорога с плато к Горису.',
    },
    next: 'field/south/goris',
  },
  {
    key: 'field/south/goris',
    title: { en: 'Goris drawer', hy: 'Գորիսի դարակ', ru: 'Ящик Гориса' },
    body: {
      en: 'A town file: orchards, rock cones, and the evening walk after the long drive.',
      hy: 'Ավանի թղթապանակ. այգիներ, ժայռե կոներ և երեկոյան զբոսանքը երկար ճանապարհից հետո։',
      ru: 'Папка городка: сады, скальные конусы и вечерняя прогулка после долгой дороги.',
    },
    next: 'field/south/goris/letters',
  },
  {
    key: 'field/south/goris/letters',
    title: { en: 'Letters', hy: 'Նամակներ', ru: 'Письма' },
    body: {
      en: 'Correspondence that stayed with the town file instead of moving to the journal.',
      hy: 'Նամակագրություն, որ մնացել է ավանի թղթապանակում՝ ամսագիր չտեղափոխված։',
      ru: 'Переписка, которая осталась в папке городка и не перешла в журнал.',
    },
    next: 'field/south/goris/letters/desk',
  },
  {
    key: 'field/south/goris/letters/desk',
    title: { en: 'The last folder', hy: 'Վերջին թղթապանակը', ru: 'Последняя папка' },
    body: {
      en: 'The last of that southern filing. It records a slow evening in Goris and stops there.',
      hy: 'Այդ հարավային դասավորման վերջին մասը։ Գրում է Գորիսի դանդաղ երեկոն և այդտեղ կանգնում։',
      ru: 'Последняя часть той южной раскладки. В ней медленный вечер в Горисе, и на этом папка кончается.',
    },
    next: '',
  },
]

function current(step: string[] | undefined) {
  const key = (step || []).join('/')
  return chain.find((item) => item.key === key)
}

export function generateMetadata({ params }: { params: { lang: string; step?: string[] } }): Metadata {
  if (!isLang(params.lang)) return {}
  const item = current(params.step)
  if (!item) return {}
  return { title: item.title[params.lang] }
}

export default function ArchivePage({ params }: { params: { lang: string; step?: string[] } }) {
  if (!isLang(params.lang)) notFound()
  const lang = params.lang as Lang
  const item = current(params.step)
  if (!item) notFound()
  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <p className="kicker">AREV</p>
      <h1 className="mt-3 font-serif text-5xl text-forest">{item.title[lang]}</h1>
      <p className="mt-6 text-lg leading-8">{item.body[lang]}</p>
      {item.next && (
        <p className="mt-8">
          <a href={`/${lang}/archive/${item.next}`} className="text-terra">{chain.find((entry) => entry.key === item.next)?.title[lang]}</a>
        </p>
      )}
    </main>
  )
}

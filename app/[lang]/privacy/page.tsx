import { isLang, type Lang } from '@/lib/i18n'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

const copy = {
  en: {
    title: 'Privacy',
    paragraphs: [
      'AREV does not run accounts, payments, or a traveller database. Pages are public editorial material.',
      'The inquiry and newsletter forms on this demonstration do not store, email, or forward what you type. The server checks that a message is present and then discards it.',
      'If this copy of the site is deployed, the operator may set SITE_INDEXING=block so responses carry a sitewide noindex header. That switch is separate from the ordinary pages of the guide.',
    ],
  },
  hy: {
    title: 'Գաղտնիություն',
    paragraphs: [
      'ԱՐԵՎ-ը չի վարում հաշիվներ, վճարումներ կամ ճամփորդների շտեմարան։ Էջերը հանրային խմբագրական նյութ են։',
      'Այս ցուցադրության հարցման և նամակագրության ձևերը չեն պահում, չեն նամակում և չեն փոխանցում ձեր գրածը։ Սերվերը ստուգում է, որ հաղորդագրություն կա, և ապա այն թողնում է։',
      'Եթե կայքի այս օրինակը տեղադրվում է, օպերատորը կարող է դնել SITE_INDEXING=block, որպեսզի պատասխանները կրեն ամբողջ կայքի noindex գլխագիր։',
    ],
  },
  ru: {
    title: 'Конфиденциальность',
    paragraphs: [
      'AREV не ведёт учётные записи, платежи или базу путешественников. Страницы — публичный редакционный материал.',
      'Формы запроса и письма в этой демонстрации не сохраняют, не отправляют и не передают написанное. Сервер проверяет, что сообщение есть, и затем отбрасывает его.',
      'Если эта копия сайта публикуется, оператор может задать SITE_INDEXING=block, чтобы ответы несли общий заголовок noindex.',
    ],
  },
}

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  if (!isLang(params.lang)) return {}
  return {
    title: copy[params.lang].title,
    robots: params.lang === 'hy' ? { index: false, follow: true } : { index: true, follow: true },
  }
}

export default function PrivacyPage({ params }: { params: { lang: string } }) {
  if (!isLang(params.lang)) notFound()
  const lang = params.lang as Lang
  const page = copy[lang]
  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="font-serif text-6xl text-forest">{page.title}</h1>
      {page.paragraphs.map((paragraph) => (
        <p key={paragraph.slice(0, 18)} className="mt-6 text-lg leading-8">{paragraph}</p>
      ))}
    </main>
  )
}

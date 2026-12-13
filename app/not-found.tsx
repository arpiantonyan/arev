import { strings } from '@/content/strings'
import { tx } from '@/lib/i18n'

export default function NotFound() {
  return (
    <main className="mx-auto max-w-page px-5 py-24">
      <p className="kicker">404</p>
      <h1 className="mt-3 font-serif text-6xl text-forest">{tx(strings.notFoundTitle, 'en')}</h1>
      <p className="mt-4 max-w-xl text-lg leading-8">{tx(strings.notFoundBody, 'en')}</p>
      <div className="mt-8 flex gap-4 text-sm">
        <a href="/en" className="border border-forest px-4 py-2">English</a>
        <a href="/hy" className="border border-forest px-4 py-2">Հայերեն</a>
        <a href="/ru" className="border border-forest px-4 py-2">Русский</a>
      </div>
    </main>
  )
}

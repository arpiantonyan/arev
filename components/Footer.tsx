import { regions } from '@/content/regions'
import { strings } from '@/content/strings'
import { tx, type Lang } from '@/lib/i18n'

export function Footer({ lang }: { lang: Lang }) {
  const sections = [
    ['destinations', strings.nav.destinations, `/${lang}/destinations`],
    ['landmarks', strings.nav.landmarks, `/${lang}/landmarks`],
    ['regions', strings.nav.regions, `/${lang}/regions`],
    ['journal', strings.nav.journal, `/${lang}/journal`],
    ['experiences', strings.nav.experiences, `/${lang}/experiences`],
    ['itineraries', strings.nav.itineraries, `/${lang}/itineraries`],
  ] as const
  const visible = lang === 'ru' ? sections.filter((item) => item[0] !== 'journal') : sections

  return (
    <footer className="mt-20 border-t border-stone bg-[#efeae0]">
      <div className="mx-auto grid max-w-page gap-10 px-5 py-14 md:grid-cols-4">
        <div>
          <p className="font-serif text-4xl text-forest">AREV</p>
          <p className="mt-4 text-sm leading-6 text-charcoal/80">{tx(strings.footerNote, lang)}</p>
        </div>
        <div>
          <p className="kicker">AREV</p>
          <ul className="mt-4 space-y-2 text-sm">
            {visible.map(([key, label, href]) => (
              <li key={key}>
                <a href={href} className="hover:text-terra">
                  {tx(label, lang)}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="kicker">{tx(strings.regionsTitle, lang)}</p>
          <ul className="mt-4 space-y-2 text-sm">
            {regions.map((region) => (
              <li key={region.slug}>
                <a href={`/${lang}/regions/${region.slug}/`} className="hover:text-terra">
                  {tx(region.title, lang)}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="kicker">{tx(strings.contact, lang)}</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href={`/${lang}/about`}>{tx(strings.about, lang)}</a></li>
            <li><a href={`/${lang}/contact`}>{tx(strings.contact, lang)}</a></li>
            <li><a href={`/${lang}/inquiry`}>{tx(strings.inquire, lang)}</a></li>
            <li><a href={`/${lang}/privacy`}>{tx(strings.privacy, lang)}</a></li>
          </ul>
          <div className="mt-6 flex gap-3 text-gold">
            <a href="#">
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="7" fill="none" stroke="currentColor"/></svg>
            </a>
            <a href="#">
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><rect x="3" y="3" width="12" height="12" fill="none" stroke="currentColor"/></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

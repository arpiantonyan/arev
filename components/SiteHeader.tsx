'use client'

import { articles } from '@/content/articles'
import { destinations } from '@/content/destinations'
import { experiences } from '@/content/experiences'
import { itineraries } from '@/content/itineraries'
import { landmarks } from '@/content/landmarks'
import { regions } from '@/content/regions'
import { strings } from '@/content/strings'
import { tx, type Lang } from '@/lib/i18n'
import debounce from 'lodash/debounce'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useMemo, useState } from 'react'

type Hit = { href: string; label: string; kind: string }

function localeHref(target: Lang, pathname: string) {
  if (!pathname || pathname === '/') return `/${target}`
  const rest = pathname.replace(/^\/(en|hy|ru)(?=\/|$)/, '') || ''
  if (target === 'ru' && (rest === '/itineraries' || rest.startsWith('/itineraries/'))) {
    return `/ru/routes${rest.slice('/itineraries'.length)}`
  }
  return `/${target}${rest}`
}

export function SiteHeader({ lang }: { lang: Lang }) {
  const pathname = usePathname() || '/'
  const [open, setOpen] = useState(false)
  const [term, setTerm] = useState('')
  const [hits, setHits] = useState<Hit[]>([])

  const catalog = useMemo(() => {
    const rows: Hit[] = []
    destinations.forEach((item) => rows.push({ href: `/${lang}/destinations/${item.slug}`, label: tx(item.title, lang), kind: tx(strings.nav.destinations, lang) }))
    landmarks.forEach((item) => rows.push({ href: `/${lang}/landmarks/${item.slug}`, label: tx(item.title, lang), kind: tx(strings.nav.landmarks, lang) }))
    regions.forEach((item) => rows.push({ href: `/${lang}/regions/${item.slug}`, label: tx(item.title, lang), kind: tx(strings.nav.regions, lang) }))
    articles.forEach((item) => rows.push({ href: `/${lang}/journal/${item.slug}`, label: tx(item.title, lang), kind: tx(strings.nav.journal, lang) }))
    experiences.forEach((item) => rows.push({ href: `/${lang}/experiences/${item.slug}`, label: tx(item.title, lang), kind: tx(strings.nav.experiences, lang) }))
    itineraries.forEach((item) => rows.push({ href: `/${lang}/itineraries/${item.slug}`, label: tx(item.title, lang), kind: tx(strings.nav.itineraries, lang) }))
    return rows
  }, [lang])

  const lookup = useMemo(
    () =>
      debounce((value: string) => {
        const needle = value.trim().toLowerCase()
        if (needle.length < 2) {
          setHits([])
          return
        }
        setHits(catalog.filter((row) => row.label.toLowerCase().includes(needle)).slice(0, 6))
      }, 160),
    [catalog],
  )

  const nav = [
    ['destinations', strings.nav.destinations],
    ['landmarks', strings.nav.landmarks],
    ['regions', strings.nav.regions],
    ['journal', strings.nav.journal],
    ['experiences', strings.nav.experiences],
    ['itineraries', strings.nav.itineraries],
  ] as const

  return (
    <header className="border-b border-stone bg-ivory/95">
      <div className="mx-auto flex max-w-page items-center justify-between gap-4 px-5 py-3 text-xs uppercase tracking-brand text-forest">
        <p className="hidden sm:block">{tx(strings.tagline, lang)}</p>
        <div className="ml-auto flex items-center gap-3">
          {(['en', 'hy', 'ru'] as Lang[]).map((code) => (
            <a key={code} href={localeHref(code, pathname)} className={code === lang ? 'text-terra' : 'text-forest'}>
              {code}
            </a>
          ))}
          <a href={`/${lang}/inquiry`} className="hidden border border-forest px-3 py-1 md:inline">
            {tx(strings.inquire, lang)}
          </a>
        </div>
      </div>
      <div className="mx-auto flex max-w-page items-end justify-between gap-6 px-5 pb-4">
        <a href={lang ? `/${lang}` : '/en'} className="font-serif text-5xl font-semibold tracking-wide text-forest">
          AREV
        </a>
        <form action={`/${lang}/search`} method="get" className="relative hidden w-full max-w-sm md:block">
          <input
            name="q"
            value={term}
            placeholder={tx(strings.searchPlaceholder, lang)}
            className="w-full border-b border-stone bg-transparent py-2 text-sm outline-none"
            onChange={(event) => {
              setTerm(event.target.value)
              lookup(event.target.value)
            }}
          />
          {hits.length > 0 && (
            <div className="absolute z-20 mt-1 w-full border border-stone bg-ivory shadow-sm">
              {hits.map((hit) => (
                <Link key={hit.href + hit.label} href={hit.href} className="block px-3 py-2 text-sm hover:bg-mist">
                  <span className="kicker">{hit.kind}</span>
                  <span className="mt-1 block text-charcoal">{hit.label}</span>
                </Link>
              ))}
            </div>
          )}
        </form>
        <button type="button" className="border border-forest px-3 py-2 text-xs uppercase tracking-brand md:hidden" onClick={() => setOpen((value) => !value)}>
          {tx(strings.menu, lang)}
        </button>
      </div>
      <nav className="mx-auto hidden max-w-page gap-6 px-5 pb-4 md:flex">
        {nav.map(([key, label]) => (
          <a key={key} href={`/${lang}/${key}`} className="text-sm text-forest hover:text-terra">
            {tx(label, lang)}
          </a>
        ))}
      </nav>
      <nav className={open ? 'border-t border-stone px-5 py-4 md:hidden' : 'hidden'}>
        {nav.map(([key, label]) => (
          <a key={key} href={`/${lang}/${key}`} className="block py-2 text-forest">
            {tx(label, lang)}
          </a>
        ))}
        <form action={`/${lang}/search`} method="get" className="mt-3">
          <input name="q" placeholder={tx(strings.searchPlaceholder, lang)} className="w-full border-b border-stone bg-transparent py-2" />
        </form>
      </nav>
    </header>
  )
}

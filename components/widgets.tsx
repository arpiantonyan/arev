'use client'

import { experiences } from '@/content/experiences'
import { strings } from '@/content/strings'
import { tx, type Lang } from '@/lib/i18n'
import _ from 'lodash'
import moment from 'moment'
import { useEffect, useState } from 'react'

type Card = { title: string; href: string; image?: string; summary?: string }

export function SeasonalRail({ lang }: { lang: Lang }) {
  const [items, setItems] = useState<Card[] | null>(null)
  useEffect(() => {
    fetch(`/api/seasonal?lang=${lang}`)
      .then((response) => response.json())
      .then((data) => setItems(data.items || []))
      .catch(() => setItems([]))
  }, [lang])
  if (!items || items.length === 0) return null
  return (
    <section className="mx-auto max-w-page px-5 py-12">
      <p className="kicker">{tx(strings.season, lang)}</p>
      <div className="mt-6 grid gap-4 md:grid-cols-4">
        {items.map((item) => (
          <a key={item.href} href={item.href} className="border border-stone bg-white/40 p-5 hover:border-terra">
            <p className="font-serif text-3xl text-forest">{item.title}</p>
          </a>
        ))}
      </div>
    </section>
  )
}

export function RelatedLandmarks({ lang, slug }: { lang: Lang; slug: string }) {
  const [items, setItems] = useState<Card[] | null>(null)
  useEffect(() => {
    fetch(`/api/related?kind=landmarks&slug=${slug}&lang=${lang}`)
      .then((response) => response.json())
      .then((data) => setItems(data.items || []))
      .catch(() => setItems([]))
  }, [lang, slug])
  if (!items) return <div className="min-h-[40px]" />
  if (!items.length) return null
  return (
    <section className="mt-14">
      <p className="text-sm text-charcoal/70">{tx(strings.loadingNearby, lang)}</p>
      <h2 className="font-serif text-4xl text-forest">{tx(strings.relatedLandmarks, lang)}</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {items.map((item) => (
          <a key={item.href} href={item.href} className="border border-stone p-4 hover:border-terra">
            <p className="font-serif text-2xl">{item.title}</p>
            <p className="mt-2 text-sm leading-6 text-charcoal/80">{item.summary}</p>
          </a>
        ))}
      </div>
    </section>
  )
}

export function TripNotes({ lang, slug }: { lang: Lang; slug: string }) {
  const [note, setNote] = useState('')
  useEffect(() => {
    fetch(`/api/destinations/${slug}?lang=${lang}`)
      .then((response) => response.json())
      .then((data) => setNote(data.season || ''))
      .catch(() => setNote(''))
  }, [lang, slug])
  if (!note) return null
  return (
    <aside className="mt-8 border border-stone bg-white/50 p-5">
      <p className="kicker">{tx(strings.season, lang)}</p>
      <p className="mt-3 text-sm leading-6">{note}</p>
    </aside>
  )
}

export function EditorsPicks({ lang }: { lang: Lang }) {
  const [items, setItems] = useState<Card[] | null>(null)
  useEffect(() => {
    fetch(`/api/journal?collection=editors&lang=${lang}`)
      .then((response) => response.json())
      .then((data) => setItems(data.items || []))
      .catch(() => setItems([]))
  }, [lang])
  if (!items || !items.length) return null
  return (
    <aside className="mt-12 border border-forest/20 bg-forest text-ivory">
      <div className="p-6">
        <p className="text-xs uppercase tracking-brand text-gold">AREV</p>
        <ul className="mt-4 space-y-3">
          {items.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="font-serif text-2xl hover:text-gold">{item.title}</a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  )
}

export function JournalPager({ lang, page, pages }: { lang: Lang; page: number; pages: number }) {
  if (pages < 2) return null
  return (
    <div className="mt-10 flex gap-3 text-sm">
      {Array.from({ length: pages }, (_, index) => index + 1).map((number) => (
        <button
          key={number}
          type="button"
          className={number === page ? 'border border-forest px-3 py-1 text-forest' : 'border border-stone px-3 py-1'}
          onClick={() => {
            window.location.href = number === 1 ? `/${lang}/journal` : `/${lang}/journal?page=${number}`
          }}
        >
          {number}
        </button>
      ))}
    </div>
  )
}

export function LoadMoreExperiences({ lang, shown }: { lang: Lang; shown: number }) {
  const [count, setCount] = useState(shown)
  const rest = experiences.slice(shown)
  if (!rest.length) return null
  const visible = experiences.slice(shown, count)
  return (
    <div className="mt-8">
      <div className="grid gap-6 md:grid-cols-3">
        {visible.map((item) => (
          <a key={item.slug} href={`/${lang}/experiences/${item.slug}`} className="group block">
            <img src={`/images/${item.image}`} alt="photo" className="h-52 w-full object-cover" />
            <p className="mt-3 font-serif text-3xl text-forest group-hover:text-terra">{tx(item.title, lang)}</p>
          </a>
        ))}
      </div>
      {count < experiences.length && (
        <button type="button" className="mt-6 border border-forest px-4 py-2 text-sm" onClick={() => setCount(experiences.length)}>
          {tx(strings.loadMore, lang)}
        </button>
      )}
    </div>
  )
}

export function ItineraryStops({ lang, slug }: { lang: Lang; slug: string }) {
  const [stops, setStops] = useState<Card[] | null>(null)
  useEffect(() => {
    fetch(`/api/itineraries/${slug}?lang=${lang}`)
      .then((response) => response.json())
      .then((data) => setStops(data.stops || []))
      .catch(() => setStops([]))
  }, [lang, slug])
  if (!stops || !stops.length) return null
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      {stops.map((stop) => (
        <a key={stop.href} href={stop.href} className="border border-stone px-3 py-2 text-sm hover:border-terra">
          {stop.title}
        </a>
      ))}
    </div>
  )
}

export function RenderedMeta({ title, description }: { title: string; description: string }) {
  useEffect(() => {
    document.title = title
    const node = document.querySelector('meta[name="description"]')
    if (node) node.setAttribute('content', description)
  }, [title, description])
  return null
}

export function OpenedLine() {
  const label = new Date().toLocaleTimeString()
  return <span>{label}</span>
}

export function ExperienceEssay({ lang, slug }: { lang: Lang; slug: string }) {
  const [paragraphs, setParagraphs] = useState<string[] | null>(null)
  useEffect(() => {
    fetch(`/api/experiences/${slug}?lang=${lang}`)
      .then((response) => response.json())
      .then((data) => setParagraphs(data.paragraphs || []))
      .catch(() => setParagraphs([]))
  }, [lang, slug])
  if (!paragraphs) return <p className="mt-5 text-sm text-charcoal/70">{tx(strings.loadingNearby, lang)}</p>
  return (
    <>
      {paragraphs.map((paragraph) => (
        <p key={paragraph.slice(0, 20)} className="prose-measure mt-5 text-lg leading-8">{paragraph}</p>
      ))}
    </>
  )
}

export function AtlasWidget() {
  const [label, setLabel] = useState('')
  useEffect(() => {
    fetch('/api/atlas')
      .then((response) => response.json())
      .then((data) => {
        const places = (data.places || []) as { title?: string }[]
        const day = Number(moment().format('DDD'))
        const picked = _.nth(places, day % Math.max(places.length, 1))
        setLabel(picked?.title || '')
      })
      .catch(() => setLabel(''))
  }, [])
  if (!label) return null
  return (
    <div className="border-t border-stone px-5 py-3 text-center text-xs uppercase tracking-brand text-gold">
      {label}
    </div>
  )
}

export function NewsletterForm({ lang }: { lang: Lang }) {
  const [done, setDone] = useState(false)
  return (
    <form
      className="mt-6 flex flex-col gap-3 sm:flex-row"
      onSubmit={async (event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        await fetch('/api/newsletter', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: data.get('email') }),
        })
        setDone(true)
      }}
    >
      <label className="sr-only" htmlFor="letter-email">{tx(strings.email, lang)}</label>
      <input id="letter-email" name="email" type="email" required placeholder={tx(strings.email, lang)} className="w-full border border-ivory/30 bg-transparent px-3 py-3 text-ivory placeholder:text-ivory/60" />
      <button className="bg-ivory px-5 py-3 text-sm text-forest" type="submit">{tx(strings.subscribe, lang)}</button>
      {done && <p className="text-sm text-ivory sm:basis-full">{tx(strings.notSent, lang)}</p>}
    </form>
  )
}

export function InquiryForm({ lang }: { lang: Lang }) {
  const [note, setNote] = useState('')
  return (
    <form
      className="mt-8 grid gap-5"
      onSubmit={async (event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        const response = await fetch('/api/inquiry', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: data.get('name'),
            email: data.get('email'),
            phone: data.get('phone'),
            message: data.get('message'),
          }),
        })
        const body = await response.json()
        setNote(body.message || tx(strings.notSent, lang))
      }}
    >
      <p className="border border-terra/40 bg-white/60 p-4 text-sm leading-6">{tx(strings.demonstration, lang)}</p>
      <label className="grid gap-2 text-sm">
        {tx(strings.name, lang)}
        <input name="name" required className="border border-stone bg-white px-3 py-3" />
      </label>
      <label className="grid gap-2 text-sm">
        {tx(strings.email, lang)}
        <input name="email" type="email" required className="border border-stone bg-white px-3 py-3" />
      </label>
      <input name="phone" placeholder={tx(strings.phone, lang)} className="border border-stone bg-white px-3 py-3" />
      <label className="grid gap-2 text-sm">
        {tx(strings.message, lang)}
        <textarea name="message" required rows={6} className="border border-stone bg-white px-3 py-3" />
      </label>
      <button type="submit" className="justify-self-start bg-forest px-5 py-3 text-sm text-ivory">{tx(strings.send, lang)}</button>
      {note && <p className="text-sm leading-6">{note}</p>}
    </form>
  )
}

export function GalleryControls({ images }: { images: string[] }) {
  const [active, setActive] = useState(0)
  if (!images.length) return null
  return (
    <div className="mt-6">
      <img src={`/images/${images[active]}`} alt="photo" className="max-h-[520px] w-full object-cover" />
      <div className="mt-3 flex gap-2">
        {images.map((image, index) => (
          <div key={image + index} className="h-16 w-20 cursor-pointer overflow-hidden" onClick={() => setActive(index)}>
            <img src={`/images/${image}`} alt="" className="h-full w-full object-cover" />
          </div>
        ))}
      </div>
    </div>
  )
}

import { strings } from '@/content/strings'
import { tx, type Lang } from '@/lib/i18n'
import Link from 'next/link'

export function Breadcrumbs({
  lang,
  items,
  className = 'text-charcoal/70',
}: {
  lang: Lang
  items: { href?: string; label: string }[]
  className?: string
}) {
  return (
    <nav aria-label={tx(strings.breadcrumb, lang)} className={`text-sm ${className}`}>
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-2">
            {index > 0 && <span aria-hidden="true">/</span>}
            {item.href ? <Link href={item.href} className="hover:text-terra">{item.label}</Link> : <span>{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}

export function Pager({
  base,
  page,
  pages,
  query,
}: {
  base: string
  page: number
  pages: number
  query: Record<string, string | undefined>
}) {
  if (pages < 2) return null
  const hrefFor = (number: number) => {
    const params = new URLSearchParams()
    Object.entries(query).forEach(([key, value]) => {
      if (value) params.set(key, value)
    })
    if (number > 1) params.set('page', String(number))
    const qs = params.toString()
    return qs ? `${base}?${qs}` : base
  }
  return (
    <nav className="mt-10 flex flex-wrap gap-2 text-sm" aria-label="Pagination">
      {Array.from({ length: pages }, (_, index) => index + 1).map((number) => (
        <a key={number} href={hrefFor(number)} className={number === page ? 'border border-forest px-3 py-2' : 'border border-stone px-3 py-2 hover:border-forest'}>
          {number}
        </a>
      ))}
    </nav>
  )
}

export function PlaceCard({ href, image, title, summary, kicker }: { href: string; image: string; title: string; summary: string; kicker?: string }) {
  return (
    <a href={href} className="card-lift group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-stone">
        <img src={`/images/${image}`} alt={title} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
      </div>
      {kicker && <p className="kicker mt-4">{kicker}</p>}
      <h2 className="mt-2 font-serif text-3xl text-forest group-hover:text-terra">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-charcoal/80">{summary}</p>
    </a>
  )
}

export function LocationSketch({ lat, lng, label, note }: { lat: number; lng: number; label: string; note: string }) {
  const x = ((lng - 43.4) / (46.6 - 43.4)) * 260 + 30
  const y = ((41.3 - lat) / (41.3 - 38.8)) * 300 + 24
  return (
    <figure className="border border-stone bg-mist/60 p-4">
      <svg viewBox="0 0 320 360" role="img" aria-label={label} className="h-auto w-full">
        <rect width="320" height="360" fill="#E7E1D6" />
        <path d="M70 40 C120 20 180 30 210 70 C250 40 290 80 280 130 C300 170 270 220 250 250 C260 290 220 330 170 320 C130 340 80 300 70 250 C30 220 40 160 55 120 C40 80 50 50 70 40 Z" fill="#D8D2C5" stroke="#293E35" strokeWidth="1.2" />
        <circle cx={x} cy={y} r="6" fill="#B65F46" />
      </svg>
      <figcaption className="mt-3 text-sm leading-6 text-charcoal/80">
        <span className="block font-serif text-2xl text-forest">{label}</span>
        {note}
      </figcaption>
    </figure>
  )
}

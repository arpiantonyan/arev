import { publishedArticles, regions } from '@/lib/content'
import { strings } from '@/content/strings'
import { destinations } from '@/content/destinations'
import { experiences } from '@/content/experiences'
import { itineraries } from '@/content/itineraries'
import { landmarks } from '@/content/landmarks'
import { cardHref, earlierRegionHref, journalArchiveHref } from '@/lib/legacy/links'
import { blocks, tx, type Lang } from '@/lib/i18n'
import { landmarkPath, regionPath } from '@/lib/urls'
import { SeasonalRail, NewsletterForm } from '@/components/widgets'
import { legacyGuides } from '@/lib/content'

const featuredSlugs = ['yerevan', 'dilijan', 'tatev', 'gyumri', 'sevan', 'goris', 'garni', 'jermuk']

export function HomeView({ lang }: { lang: Lang }) {
  const featured = featuredSlugs.map((slug) => destinations.find((item) => item.slug === slug)).filter(Boolean)
  const stories = publishedArticles().slice(0, 4)
  const lead = stories[0]
  const rest = stories.slice(1)

  return (
    <div>
      <section className="hero-frame relative">
        <img src="/images/dilijan.jpg" alt="" />
        <div className="absolute inset-0 bg-gradient-to-t from-pine/85 via-pine/25 to-pine/20" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-page px-5 pb-12 text-ivory md:pb-16">
          <p className="text-xs uppercase tracking-brand text-gold">AREV</p>
          <h1 className="mt-3 max-w-3xl font-serif text-6xl leading-none text-ivory md:text-8xl">{tx(strings.tagline, lang)}</h1>
          <p className="pull mt-6 max-w-xl text-2xl text-ivory/90">{tx(strings.homeLead, lang)}</p>
          <form action={`/${lang}/search`} method="get" className="mt-8 flex max-w-xl bg-ivory/95">
            <input name="q" placeholder={tx(strings.searchPlaceholder, lang)} className="w-full bg-transparent px-4 py-4 text-charcoal" />
            <button className="bg-terra px-5 text-sm text-ivory" type="submit">{tx(strings.search, lang)}</button>
          </form>
        </div>
      </section>

      <section className="mx-auto max-w-page px-5 py-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="kicker">{tx(strings.featured, lang)}</p>
            <h2 className="mt-2 font-serif text-5xl text-forest">{tx(strings.nav.destinations, lang)}</h2>
          </div>
          <a href={`/${lang}/destinations`} className="text-sm text-terra">{tx(strings.allDestinations, lang)}</a>
        </div>
        <div className="ornament mt-6" />
        <div className="mt-8 grid gap-6 md:grid-cols-4">
          {featured.map((item, index) => item && (
            <a key={item.slug} href={cardHref(lang, item.slug)} className={index === 0 ? 'card-lift md:col-span-2' : 'card-lift'}>
              <img src={`/images/${item.image}`} alt={tx(item.title, lang)} className={index === 0 ? 'h-[460px] w-full object-cover' : 'h-64 w-full object-cover'} />
              <h3 className="mt-3 font-serif text-3xl text-forest">{tx(item.title, lang)}</h3>
              <p className="mt-2 text-sm leading-6 text-charcoal/75">{tx(item.summary, lang)}</p>
            </a>
          ))}
        </div>
      </section>

      <SeasonalRail lang={lang} />

      <section className="bg-forest text-ivory">
        <div className="mx-auto grid max-w-page gap-8 px-5 py-16 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs uppercase tracking-brand text-gold">{tx(strings.regionsTitle, lang)}</p>
            <h2 className="mt-3 font-serif text-5xl">{tx(strings.inRegion, lang)}</h2>
          </div>
          <ul className="divide-y divide-ivory/15">
            {regions.map((region, index) => (
              <li key={region.slug}>
                <a href={regionPath(lang, region.slug)} className="flex items-baseline justify-between gap-4 py-4 hover:text-gold">
                  <span className="font-serif text-3xl">{tx(region.title, lang)}</span>
                  <span className="text-xs text-gold">0{index + 1}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-page px-5 py-16">
        <div className="flex items-end justify-between">
          <h2 className="font-serif text-5xl text-forest">{tx(strings.landmarksTitle, lang)}</h2>
          <a href={`/${lang}/landmarks`} className="text-sm text-terra">{tx(strings.allLandmarks, lang)}</a>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {landmarks.slice(0, 6).map((item) => (
            <a key={item.slug} href={landmarkPath(lang, item.slug)} className="group">
              <img src={`/images/${item.image}`} alt={tx(item.title, lang)} className="h-56 w-full object-cover" />
              <h3 className="mt-3 font-serif text-3xl text-forest group-hover:text-terra">{tx(item.title, lang)}</h3>
              <p className="mt-2 text-sm leading-6">{tx(item.summary, lang)}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-page gap-10 px-5 pb-8 md:grid-cols-[1.3fr_0.7fr]">
        <div>
          <p className="kicker">{tx(strings.journalTitle, lang)}</p>
          {lead && (
            <a href={`/${lang}/journal/${lead.slug}`} className="mt-4 block">
              <img src={`/images/${lead.image}`} alt={tx(lead.title, lang)} className="h-80 w-full object-cover" />
              <h2 className="mt-4 font-serif text-5xl text-forest">{tx(lead.title, lang)}</h2>
              <p className="mt-3 max-w-2xl text-base leading-7">{tx(lead.summary, lang)}</p>
            </a>
          )}
        </div>
        <div className="space-y-6">
          {rest.map((story) => (
            <a key={story.slug} href={`/${lang}/journal/${story.slug}`} className="block border-t border-stone pt-4">
              <h3 className="font-serif text-3xl text-forest">{tx(story.title, lang)}</h3>
              <p className="mt-2 text-sm leading-6">{tx(story.summary, lang)}</p>
            </a>
          ))}
          <a href={`/${lang}/journal`} className="inline-block text-sm text-terra">{tx(strings.allStories, lang)}</a>
        </div>
      </section>

      <section className="mx-auto max-w-page px-5 py-12">
        <h2 className="font-serif text-5xl text-forest">{tx(strings.experiencesTitle, lang)}</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {experiences.slice(0, 3).map((item) => (
            <a key={item.slug} href={`/${lang}/experiences/${item.slug}`}>
              <img src={`/images/${item.image}`} alt={tx(item.title, lang)} className="h-52 w-full object-cover" />
              <h3 className="mt-3 font-serif text-3xl text-forest">{tx(item.title, lang)}</h3>
              <p className="mt-2 text-sm leading-6">{tx(item.summary, lang)}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-page px-5 py-8">
        <h2 className="font-serif text-5xl text-forest">{tx(strings.itinerariesTitle, lang)}</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {itineraries.slice(0, 3).map((item) => (
            <a key={item.slug} href={`/${lang}/itineraries/${item.slug}`} className="border border-stone p-5 hover:border-forest">
              <p className="kicker">{tx(strings.pace[item.pace], lang)}</p>
              <h3 className="mt-3 font-serif text-3xl text-forest">{tx(item.title, lang)}</h3>
              <p className="mt-3 text-sm leading-6">{tx(item.summary, lang)}</p>
            </a>
          ))}
        </div>
      </section>

      {lang === 'en' && (
        <section className="mx-auto max-w-page px-5 py-10">
          <p className="kicker">{tx(strings.archive, lang)}</p>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {regions.slice(0, 4).map((region) => (
              <li key={region.slug}><a href={earlierRegionHref(region.slug)} className="underline decoration-stone">{tx(region.title, lang)}</a></li>
            ))}
            {legacyGuides.map((slug) => (
              <li key={slug}><a href={journalArchiveHref(slug)} className="underline decoration-stone">{slug.replace(/-/g, ' ')}</a></li>
            ))}
            <li><a href="/en/journal/armenian-coffee-houses-2016" className="underline decoration-stone">Coffee houses, 2016</a></li>
            <li><a href="/en/journal/sevan-ferry-notes" className="underline decoration-stone">Sevan ferry notes</a></li>
            <li><a href="/en/archive" className="underline decoration-stone">Desk archive</a></li>
          </ul>
        </section>
      )}

      <section className="bg-forest text-ivory">
        <div className="mx-auto grid max-w-page gap-8 px-5 py-16 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-5xl">{tx(strings.newsletterTitle, lang)}</h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-ivory/80">{tx(strings.newsletterBody, lang)}</p>
            <NewsletterForm lang={lang} />
          </div>
          <div className="md:pl-10">
            <h2 className="font-serif text-5xl">{tx(strings.inquire, lang)}</h2>
            <p className="mt-4 text-sm leading-6 text-ivory/80">{tx(strings.inquiryBand, lang)}</p>
            <a href={`/${lang}/inquiry`} className="mt-6 inline-block border border-ivory px-5 py-3 text-sm">{tx(strings.inquire, lang)}</a>
          </div>
        </div>
      </section>
      <p className="sr-only">{blocks(featured[0]?.body, lang)[0]}</p>
    </div>
  )
}

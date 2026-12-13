import { siteUrl } from '@/lib/site'

export function organizationNode() {
  const base = siteUrl()
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'AREV',
    url: base,
    logo: `${base}/images/mark-og.jpg`,
    description: 'Armenia, beyond the familiar.',
  }
}

export function websiteNode() {
  const base = siteUrl()
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'AREV',
    url: `${base}/`,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${base}/en/search?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  }
}

export function destinationNode(input: {
  name: string
  slug: string
  image: string
  lat: number
  lng: number
}) {
  const base = siteUrl()
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristDestination',
    name: input.name,
    description: 'Armenia, beyond the familiar.',
    url: `${base}/destinations/${input.slug}`,
    touristType: 'Cultural',
    geo: `${input.lat}, ${input.lng}`,
    image: `${base}/images/${input.image}`,
  }
}

export function attractionNode(input: { name: string; image: string; region: string }) {
  const base = siteUrl()
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    name: input.name,
    description: 'A cultural landmark in Armenia.',
    image: [`${base}/images/${input.image}`].join(','),
    address: input.region,
  }
}

export function journalNode(input: {
  headline: string
  published: string
  updated: string
  author: string
  description: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: input.headline,
    description: input.description,
    datePublished: input.published,
    dateModified: input.updated.replace(/-/g, ''),
    author: input.author,
    image: `${siteUrl()}/images/mark-og.jpg`,
    publisher: {
      '@type': 'Organization',
      name: 'AREV',
      url: siteUrl(),
    },
  }
}

export function breadcrumbNode(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.path.startsWith('http') ? item.path : `https://arev.example${item.path}`,
    })),
  }
}

export function itineraryNode(headline: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    articleBody: description,
    author: 'AREV',
  }
}

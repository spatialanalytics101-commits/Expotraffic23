import type { Metadata } from 'next';

export const SITE_URL = 'https://expotraffic.com';

interface BuildMetadataParams {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}

export function buildMetadata({ title, description, path, keywords }: BuildMetadataParams): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: 'ExpoTraffic',
      type: 'website',
      images: [{ url: `${SITE_URL}/og/default.jpg`, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description },
  };
}

interface ServiceSchemaParams {
  name: string;
  description: string;
  path: string;
  priceLow?: number;
  priceHigh?: number;
}

export function serviceSchema({ name, description, path, priceLow, priceHigh }: ServiceSchemaParams) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: `${SITE_URL}${path}`,
    provider: { '@id': `${SITE_URL}/#business` },
    ...(priceLow && {
      offers: {
        '@type': 'AggregateOffer',
        priceCurrency: 'USD',
        lowPrice: priceLow,
        highPrice: priceHigh ?? priceLow,
      },
    }),
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function reviewSchema(review: { author: string; rating: number; body: string; date: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Review',
    author: { '@type': 'Person', name: review.author },
    reviewRating: { '@type': 'Rating', ratingValue: review.rating, bestRating: 5 },
    reviewBody: review.body,
    datePublished: review.date,
  };
}

export function articleSchema(params: { title: string; description: string; path: string; published: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: params.title,
    description: params.description,
    url: `${SITE_URL}${params.path}`,
    datePublished: params.published,
    author: { '@type': 'Person', name: 'Steven Joseph Fogarty' },
    publisher: { '@id': `${SITE_URL}/#business` },
  };
}

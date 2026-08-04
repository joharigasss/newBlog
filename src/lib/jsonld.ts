import type { AUTHOR } from './site';

export function organizationJsonLd(siteUrl: string, name: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name,
    url: siteUrl,
    logo: `${siteUrl}/favicon.svg`,
  };
}

export function websiteJsonLd(siteUrl: string, name: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name,
    url: siteUrl,
    description,
    inLanguage: 'ja',
    publisher: { '@type': 'Organization', name, url: siteUrl },
  };
}

export function personJsonLd(
  author: typeof AUTHOR,
  siteUrl: string,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: author.name,
    url: `${siteUrl}${author.url}`,
    knowsAbout: author.knowsAbout,
    description: `${author.region}（${author.climateZone}）で家庭菜園歴${author.yearsExperience}年以上。${author.setup}。`,
  };
}

export function articleJsonLd(opts: {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified: string;
  image?: string;
  inLanguage?: string;
  authorName: string;
  authorUrl: string;
  publisherName: string;
  siteUrl: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: opts.title,
    description: opts.description,
    url: opts.url,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified,
    inLanguage: opts.inLanguage ?? 'ja',
    image: opts.image ? [opts.image] : undefined,
    author: {
      '@type': 'Person',
      name: opts.authorName,
      url: opts.authorUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: opts.publisherName,
      url: opts.siteUrl,
      logo: {
        '@type': 'ImageObject',
        url: `${opts.siteUrl}/favicon.svg`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': opts.url,
    },
  };
}

export function breadcrumbJsonLd(
  items: { name: string; url: string }[],
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function faqJsonLd(
  faqs: { question: string; answer: string }[],
) {
  if (!faqs.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };
}

export function howToJsonLd(opts: {
  name: string;
  description: string;
  steps: { name: string; text: string }[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: opts.name,
    description: opts.description,
    step: opts.steps.map((s, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: s.name,
      text: s.text,
    })),
  };
}

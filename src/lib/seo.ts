import type { Metadata } from 'next';
import { COMPANY_INFO, WEBSITE_KEYWORDS } from '@/data/company';
import type { Machine } from '@/data/machines';

export const SITE_URL = 'https://universalfusingsystems.com';

interface BuildMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
}

export function buildMetadata({
  title,
  description,
  path,
  keywords = [],
  image = '/images/machine-a3-double-auto.jpg',
}: BuildMetadataOptions): Metadata {
  const url = `${SITE_URL}${path === '/' ? '' : path}`;
  const ogImage = image.startsWith('http') ? image : `${SITE_URL}${image}`;

  const mergedKeywords = Array.from(
    new Set([...keywords, ...WEBSITE_KEYWORDS.brand, ...WEBSITE_KEYWORDS.local])
  );

  return {
    title,
    description,
    keywords: mergedKeywords,
    alternates: {
      canonical: url,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      url,
      siteName: COMPANY_INFO.name,
      title,
      description,
      images: [
        {
          url: ogImage,
          width: 800,
          height: 600,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  };
}

export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: COMPANY_INFO.name,
    alternateName: COMPANY_INFO.shortName,
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo-uf.webp`,
    foundingDate: COMPANY_INFO.established,
    founder: {
      '@type': 'Person',
      name: COMPANY_INFO.ceo,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: COMPANY_INFO.phone,
      contactType: 'sales',
      email: COMPANY_INFO.email,
      areaServed: ['IN', 'Global'],
      availableLanguage: ['English', 'Hindi', 'Marathi'],
    },
    sameAs: [
      COMPANY_INFO.socials.instagram,
      COMPANY_INFO.socials.facebook,
      COMPANY_INFO.socials.youtube,
    ],
  };
}

export function getLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: COMPANY_INFO.name,
    image: `${SITE_URL}/images/logo-uf.webp`,
    '@id': `${SITE_URL}/#localbusiness`,
    url: SITE_URL,
    telephone: COMPANY_INFO.phone,
    email: COMPANY_INFO.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress:
        'S. No. 100/5, Aryan Green Park, Office No. G-03, Near Gorkshnath Temple, Raykar Mala Road, Dhayari',
      addressLocality: 'Pune',
      addressRegion: 'Maharashtra',
      postalCode: '411041',
      addressCountry: 'IN',
    },
    areaServed: 'India and International',
  };
}

export function getWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: COMPANY_INFO.name,
    url: SITE_URL,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_URL}/products?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function getBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === '/' ? '' : item.path}`,
    })),
  };
}

export function getProductSchema(machine: Machine) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: machine.name,
    image: machine.images.map((img) => `${SITE_URL}${img}`),
    description: machine.seoDescription,
    sku: machine.slug.toUpperCase(),
    keywords: [
      machine.name,
      machine.series,
      machine.phase,
      machine.cooling,
      machine.dailyCapacity,
      ...WEBSITE_KEYWORDS.brand,
      ...WEBSITE_KEYWORDS.applications,
    ].join(', '),
    brand: {
      '@type': 'Brand',
      name: 'UFS',
    },
    manufacturer: {
      '@type': 'Organization',
      name: COMPANY_INFO.name,
    },
    category:
      machine.category === 'fusing'
        ? 'PVC ID Card Fusing Machines'
        : 'Automatic Motorized ID Card Cutters',
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'Cycle Capacity', value: machine.capacityCycle },
      { '@type': 'PropertyValue', name: 'Daily Capacity', value: machine.dailyCapacity },
      { '@type': 'PropertyValue', name: 'Plate / Card Size', value: machine.plateSize },
      { '@type': 'PropertyValue', name: 'Power Connection', value: machine.powerRating },
      { '@type': 'PropertyValue', name: 'Power Supply', value: machine.powerSupply },
      { '@type': 'PropertyValue', name: 'Cooling System', value: machine.cooling },
      { '@type': 'PropertyValue', name: 'Machine Weight', value: machine.weight },
      { '@type': 'PropertyValue', name: 'Warranty', value: machine.warranty },
    ],
  };
}

export function getArticleSchema(article: {
  title: string;
  description: string;
  slug: string;
  publishedAt: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    url: `${SITE_URL}/blog/${article.slug}`,
    datePublished: article.publishedAt,
    author: {
      '@type': 'Organization',
      name: COMPANY_INFO.name,
    },
    publisher: {
      '@type': 'Organization',
      name: COMPANY_INFO.name,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/images/logo-uf.webp`,
      },
    },
  };
}

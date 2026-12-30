import type { MetadataRoute } from 'next';
import { MACHINES } from '@/data/machines';
import { BLOG_POSTS } from '@/data/blog';
import { SITE_URL } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = [
    '',
    '/about',
    '/products',
    '/pvc-id-card-fusing-machines',
    '/applications',
    '/why-choose-us',
    '/gallery',
    '/blog',
    '/contact',
    '/quote',
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === '' || route === '/products' ? ('weekly' as const) : ('monthly' as const),
    priority: route === '' ? 1.0 : route === '/products' || route === '/pvc-id-card-fusing-machines' ? 0.9 : 0.8,
  }));

  const productRoutes = MACHINES.map((machine) => ({
    url: `${SITE_URL}/products/${machine.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }));

  const blogRoutes = BLOG_POSTS.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...productRoutes, ...blogRoutes];
}

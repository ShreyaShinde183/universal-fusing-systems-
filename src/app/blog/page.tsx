import Link from 'next/link';
import { ArrowRight, Clock } from 'lucide-react';
import { BLOG_POSTS } from '@/data/blog';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'ID Card Manufacturing Guides & Technical Articles',
  description:
    'Technical guides on PVC ID card fusing machines, A3 vs A4 comparisons, motorized card cutters, and starting an ID card manufacturing business in India.',
  path: '/blog',
  keywords: [
    'PVC ID card manufacturing',
    'How does a PVC ID card fusing machine work',
    'A3 vs A4 PVC card fusing machines',
  ],
});

export default function BlogIndexPage() {
  return (
    <main className="bg-surface">
      <Breadcrumbs
        items={[
          { name: 'Home', path: '/' },
          { name: 'Guides & Blog', path: '/blog' },
        ]}
      />

      <section className="bg-navy text-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan">
            Knowledge Center
          </p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight">
            ID Card Manufacturing Guides
          </h1>
          <p className="mt-3 max-w-2xl text-slate-300">
            Practical technical and buyer guides from Universal Fusing Systems on PVC card fusing, die cutting, and production planning.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                  <span className="font-bold uppercase tracking-wider text-cyan">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readTime}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-navy leading-snug">
                  <Link href={`/blog/${post.slug}`} className="hover:text-royal transition-colors">
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{post.description}</p>
              </div>
              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-royal hover:text-navy"
              >
                <span>Read Guide</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

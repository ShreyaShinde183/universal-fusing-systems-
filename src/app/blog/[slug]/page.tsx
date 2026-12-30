import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { BLOG_POSTS, getBlogPostBySlug } from '@/data/blog';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { buildMetadata, getArticleSchema } from '@/lib/seo';

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return { title: 'Guide Not Found' };
  return buildMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    keywords: post.keywords,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  return (
    <main className="bg-surface pb-16">
      <JsonLd data={getArticleSchema(post)} />
      <Breadcrumbs
        items={[
          { name: 'Home', path: '/' },
          { name: 'Guides', path: '/blog' },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
      />

      <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-10 space-y-8">
        <header className="space-y-4">
          <span className="inline-block rounded-full bg-cyan/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-royal">
            {post.category} &bull; {post.readTime}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-navy tracking-tight">
            {post.title}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {post.description}
          </p>
        </header>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm space-y-8">
          {post.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="text-xl font-bold text-navy">{section.heading}</h2>
              {section.body.map((para) => (
                <p key={para} className="text-slate-700 leading-relaxed">
                  {para}
                </p>
              ))}
            </section>
          ))}

          <div className="border-t border-slate-200 pt-6">
            <h3 className="text-base font-bold text-navy mb-3">
              Recommended UFS Machinery
            </h3>
            <div className="flex flex-wrap gap-3">
              {post.recommendedProducts.map((prod) => (
                <Link
                  key={prod.slug}
                  href={`/products/${prod.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-surface px-4 py-2 text-sm font-bold text-royal hover:border-royal transition-colors"
                >
                  <span>{prod.name}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-navy text-white p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold">Need Machine Pricing or Technical Advice?</h2>
            <p className="text-sm text-slate-300 mt-1">
              Talk directly with Universal Fusing Systems in Pune for model recommendations.
            </p>
          </div>
          <Link
            href="/quote"
            className="inline-flex items-center gap-2 rounded-xl bg-cyan px-5 py-3 text-sm font-bold text-navy hover:bg-white transition-colors shrink-0"
          >
            <span>Request a Quote</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-royal hover:text-navy"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>All Manufacturing Guides</span>
          </Link>
        </div>
      </article>
    </main>
  );
}

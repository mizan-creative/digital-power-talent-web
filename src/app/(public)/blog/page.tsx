import type { Metadata } from 'next';
import Link from 'next/link';
import { getArticles } from '@/server/data';
export const metadata: Metadata = { title: 'Blog' };
export default async function Blog() {
  const articles = await getArticles();
  return (
    <div className="container-dpt py-[68px]">
      <p className="eyebrow">Blog</p>
      <h1 className="mt-3 text-[clamp(36px,6vw,68px)] font-semibold">Artikel &amp; wawasan</h1>
      {articles.length === 0
        ? <p className="card mt-10 p-8" style={{ color: 'var(--muted)' }}>Belum ada artikel terbit. Artikel dikelola admin melalui dashboard; draft tidak tampil ke publik.</p>
        : <div className="mt-10 grid gap-5 md:grid-cols-3">{articles.map(a => (
            <article key={a.id} className="card p-7">
              <p className="text-sm" style={{ color: 'var(--muted)' }}>{a.publishedAt ? new Date(a.publishedAt).toLocaleDateString('id-ID') : ''}</p>
              <h2 className="mt-2 text-[26px] font-semibold"><Link href={`/blog/${a.slug}`}>{a.title}</Link></h2>
              {a.excerpt && <p className="mt-2" style={{ color: 'var(--muted)' }}>{a.excerpt}</p>}
            </article>))}</div>}
    </div>
  );
}

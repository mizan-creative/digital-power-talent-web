import { notFound } from 'next/navigation';
import { prisma, hasDatabase } from '@/lib/prisma';
export default async function Artikel({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!hasDatabase) notFound();
  const a = await prisma.article.findFirst({ where: { slug, status: 'PUBLISHED' } }).catch(() => null);
  if (!a) notFound();
  return (
    <article className="container-dpt max-w-3xl py-[68px]">
      <p className="text-sm" style={{ color: 'var(--muted)' }}>{a.publishedAt ? new Date(a.publishedAt).toLocaleDateString('id-ID') : ''}{a.authorName ? ` · ${a.authorName}` : ''}</p>
      <h1 className="mt-3 text-[clamp(36px,5vw,68px)] font-semibold">{a.title}</h1>
      {a.excerpt && <p className="mt-5 text-lg" style={{ color: 'var(--muted)' }}>{a.excerpt}</p>}
      <div className="mt-8 space-y-5 text-lg leading-relaxed">{a.content.split(/\n{2,}/).map((p, i) => <p key={i}>{p}</p>)}</div>
    </article>
  );
}

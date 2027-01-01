import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getServices } from '@/server/data';
import { formatRupiah, unitLabel, waLink } from '@/lib/format';
import AddToCart from '@/components/AddToCart';
export async function generateStaticParams() {
  const services = await getServices();
  return services.map(s => ({ slug: s.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = (await getServices()).find(x => x.slug === slug);
  return { title: s?.name ?? 'Layanan', description: s?.summary };
}
export default async function Detail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = (await getServices()).find(x => x.slug === slug);
  if (!s) notFound();
  return (
    <div className="container-dpt py-[68px]">
      <Link href="/produk-jasa" className="font-semibold underline">← Kembali ke katalog</Link>
      <div className="mt-8 grid gap-10 lg:grid-cols-[61.8fr_38.2fr]">
        <article>
          <p className="eyebrow">{s.category}</p>
          <h1 className="mt-3 text-[clamp(36px,5vw,68px)] font-semibold">{s.name}</h1>
          <p className="mt-5 text-lg" style={{ color: 'var(--muted)' }}>{s.description || s.summary}</p>
          <h2 className="mt-10 text-[26px] font-semibold">Fitur</h2>
          <ul className="mt-4 space-y-3">{s.features.map(f => <li key={f} className="flex gap-3"><span aria-hidden style={{ color: 'var(--brand-green)' }}>✓</span>{f}</li>)}</ul>
          <h2 className="mt-10 text-[26px] font-semibold">Cara memulai</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5" style={{ color: 'var(--muted)' }}>
            <li>Konsultasi awal gratis via WhatsApp atau form.</li>
            <li>Penilaian kebutuhan dan penawaran final.</li>
            <li>Pelaksanaan dengan laporan berkala yang terukur.</li>
          </ol>
        </article>
        <aside className="card h-fit p-7">
          <p className="text-sm" style={{ color: 'var(--muted)' }}>Harga awal</p>
          <p className="mt-1 font-display text-[42px] font-bold">{formatRupiah(s.price)}<span className="text-lg font-medium" style={{ color: 'var(--muted)' }}>{unitLabel(s.priceUnit, s.unitNote)}</span></p>
          <div className="mt-6 grid gap-3">
            <AddToCart item={{ slug: s.slug, name: s.name, price: s.price, priceUnit: s.priceUnit }} />
            <a className="btn btn-outline" href={waLink(`Halo, saya ingin konsultasi paket ${s.name}.`)} target="_blank" rel="noreferrer">Tanya via WhatsApp</a>
            <Link className="btn btn-outline" href={`/kontak?layanan=${encodeURIComponent(s.name)}`}>Form Konsultasi</Link>
          </div>
        </aside>
      </div>
    </div>
  );
}

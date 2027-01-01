'use client';
import Link from 'next/link';
import { useState } from 'react';
import { formatRupiah, unitLabel, waLink } from '@/lib/format';
import { useCart } from './CartProvider';
import type { PublicService } from '@/server/data';

export default function Catalog({ services, categories }: { services: PublicService[]; categories: string[] }) {
  const [cat, setCat] = useState('All');
  const { add, items } = useCart();
  const shown = cat === 'All' ? services : services.filter(s => s.category === cat);
  return (
    <>
      <div className="mt-8 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Filter kategori layanan">
        {['All', ...categories].map(c => (
          <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
            className={`btn whitespace-nowrap ${cat === c ? 'btn-primary' : 'btn-outline'}`}>{c}</button>
        ))}
      </div>
      {shown.length === 0
        ? <p className="card mt-8 p-8" style={{ color: 'var(--muted)' }}>Belum ada layanan aktif pada kategori ini.</p>
        : <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {shown.map((s, i) => (
              <article key={s.slug} className={`card service-card flex h-full flex-col p-7 ${i % 3 === 1 ? 'tone-b' : i % 3 === 2 ? 'tone-c' : ''}`}>
                <p className="eyebrow">{s.category}</p>
                <h2 className="mt-2 text-[26px] font-semibold">{s.name}</h2>
                <p className="mt-2" style={{ color: 'var(--muted)' }}>{s.summary}</p>
                <ul className="mt-4 flex-1 space-y-2 text-sm">
                  {s.features.map(f => <li key={f} className="flex gap-2"><span aria-hidden style={{ color: 'var(--brand-green)' }}>✓</span>{f}</li>)}
                </ul>
                <p className="mt-6 font-display text-2xl font-bold" style={{ color: 'var(--brand-green-dark)' }}>{formatRupiah(s.price)}<span className="text-base font-medium" style={{ color: 'var(--muted)' }}>{unitLabel(s.priceUnit, s.unitNote)}</span></p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Link className="btn btn-outline" href={`/produk-jasa/${s.slug}`}>Detail</Link>
                  <button className="btn btn-primary" onClick={() => add({ slug: s.slug, name: s.name, price: s.price, priceUnit: s.priceUnit })}>
                    {items.some(i => i.slug === s.slug) ? 'Di Daftar Minat ✓' : 'Tambah ke Daftar Minat'}
                  </button>
                  <a className="btn btn-outline" href={waLink(`Halo, saya ingin bertanya tentang paket ${s.name}.`)} target="_blank" rel="noreferrer">Tanya Paket Ini</a>
                </div>
              </article>
            ))}
          </div>}
      <p className="mt-6 text-sm" style={{ color: 'var(--muted)' }}>
        Harga katalog layanan PT. Digital Power Talent. Angka potensi pada paket
        Marketer adalah potensi, bukan jaminan hasil. Penawaran final mengikuti kebutuhan.
      </p>
    </>
  );
}

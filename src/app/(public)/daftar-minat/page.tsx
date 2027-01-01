'use client';
import Link from 'next/link';
import { useCart } from '@/components/CartProvider';
import LeadForm from '@/components/LeadForm';
import { formatRupiah, unitLabel } from '@/lib/format';
export default function DaftarMinat() {
  const { items, remove, clear } = useCart();
  const total = items.reduce((sum, i) => sum + (i.price ?? 0), 0);
  return (
    <div className="container-dpt py-[68px]">
      <p className="eyebrow">Daftar Minat</p>
      <h1 className="mt-3 text-[clamp(36px,6vw,68px)] font-semibold">Permintaan konsultasi &amp; penawaran</h1>
      {items.length === 0 ? (
        <div className="card mt-10 p-8">
          <p style={{ color: 'var(--muted)' }}>Daftar minat masih kosong.</p>
          <Link href="/produk-jasa" className="btn btn-primary mt-5">Lihat Katalog Layanan</Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 lg:grid-cols-[61.8fr_38.2fr]">
          <div>
            <ul className="card divide-y">
              {items.map(i => (
                <li key={i.slug} className="flex flex-wrap items-center justify-between gap-3 px-6 py-5">
                  <div><p className="font-display font-semibold">{i.name}</p>
                  <p style={{ color: 'var(--muted)' }}>{formatRupiah(i.price)}{unitLabel(i.priceUnit)}</p></div>
                  <button className="btn btn-outline" onClick={() => remove(i.slug)} aria-label={`Hapus ${i.name}`}>Hapus</button>
                </li>
              ))}
            </ul>
            <p className="mt-5 font-display text-xl">Perkiraan harga awal: <strong>{formatRupiah(total)}</strong></p>
            <p className="mt-2 text-sm" style={{ color: 'var(--muted)' }}>
              Satuan tiap layanan mengikuti katalog (bulanan/proyek). Ini harga awal; penawaran final mengikuti kebutuhan.
              Setelah permintaan terkirim, tim kami akan menghubungi Anda melalui WhatsApp atau email untuk konfirmasi kebutuhan, penawaran final, dan tata cara pembayaran.
            </p>
            <button className="btn btn-outline mt-4" onClick={clear}>Kosongkan Daftar</button>
          </div>
          <LeadForm compact serviceSlugs={items.map(i => i.slug)} defaultSubject={`Permintaan penawaran: ${items.map(i => i.name).join(', ')}`} />
        </div>
      )}
    </div>
  );
}

import type { Metadata } from 'next';
import { getServices, getCategories } from '@/server/data';
import Catalog from '@/components/Catalog';
import { Reveal } from '@/components/Chrome';
export const metadata: Metadata = { title: 'Produk Jasa' };
export default async function ProdukJasa() {
  const [services, categories] = await Promise.all([getServices(), getCategories()]);
  return (
    <div className="container-dpt py-[68px]">
      <Reveal><p className="eyebrow">Produk Jasa</p>
      <h1 className="mt-3 text-[clamp(36px,6vw,68px)] font-semibold">Katalog layanan &amp; harga transparan</h1>
      <p className="mt-4 max-w-2xl text-lg" style={{ color: 'var(--muted)' }}>13 layanan dalam 6 kategori. Tambahkan ke daftar minat, lalu kirim sebagai permintaan konsultasi/penawaran.</p></Reveal>
      <Catalog services={services} categories={categories} />
    </div>
  );
}

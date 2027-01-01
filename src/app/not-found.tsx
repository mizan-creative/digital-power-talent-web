import Link from 'next/link';
export default function NotFound() {
  return <div className="container-dpt py-[68px] text-center">
    <p className="font-display text-[68px] font-bold" style={{ color: 'var(--brand-red)' }}>404</p>
    <h1 className="text-[42px] font-semibold">Halaman tidak ditemukan</h1>
    <Link href="/" className="btn btn-primary mt-6">Kembali ke Beranda</Link>
  </div>;
}

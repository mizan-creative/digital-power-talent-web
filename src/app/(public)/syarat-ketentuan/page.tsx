import type { Metadata } from 'next';
import Link from 'next/link';
export const metadata: Metadata = { title: 'Syarat & Ketentuan' };
export default function Page() {
  return (
    <div className="container-dpt max-w-3xl py-[68px]">
      <p className="eyebrow">Legal</p>
      <h1 className="mt-3 text-[clamp(36px,5vw,68px)] font-semibold">Syarat & Ketentuan</h1>
      <p className="card mt-8 p-7" style={{ color: 'var(--muted)' }}>
        Naskah resmi syarat dan ketentuan layanan PT. Digital Power Talent akan diterbitkan pada halaman ini.
        Untuk pertanyaan terkait, silakan hubungi kami melalui <Link className="font-semibold underline" href="/kontak">halaman Kontak</Link>.
      </p>
    </div>
  );
}

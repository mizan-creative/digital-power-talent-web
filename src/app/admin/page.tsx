import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/auth';
import { prisma, hasDatabase } from '@/lib/prisma';
import { services, partnersRow1, partnersRow2, faqs } from '@/lib/seed-data';
import LogoutButton from '@/components/LogoutButton';
export default async function Admin() {
  const session = await getAdminSession();
  if (!session) redirect('/admin/login');
  let counts = { services: services.length, partners: partnersRow1.length + partnersRow2.length, faqs: faqs.length, leads: 0, articles: 0 };
  let dbNote = 'Database belum terhubung — menampilkan hitungan seed lokal. Jalankan Docker Postgres + migrasi + seed (lihat README).';
  if (hasDatabase) {
    try {
      const [s, p, f, l, a] = await Promise.all([prisma.service.count(), prisma.partner.count(), prisma.faq.count(), prisma.lead.count(), prisma.article.count()]);
      counts = { services: s, partners: p, faqs: f, leads: l, articles: a };
      dbNote = 'Terhubung ke PostgreSQL.';
    } catch { dbNote = 'DATABASE_URL terisi tetapi database tidak terjangkau — menampilkan seed lokal.'; }
  }
  const cards = [
    ['Layanan & Kategori', counts.services, '/admin/layanan'], ['Mitra', counts.partners, '/admin/mitra'],
    ['FAQ', counts.faqs, '/admin/faq'], ['Lead', counts.leads, '/admin/lead'], ['Blog/Artikel', counts.articles, '/admin/blog'],
    ['Pengaturan Tampilan', '—', '/admin/pengaturan/tampilan'], ['Keamanan & Rate Limiter', '—', '/admin/pengaturan/keamanan'],
    ['Chatbot AI', '—', '/admin/chatbot'],
  ] as const;
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><h1 className="text-[42px] font-semibold">Dashboard Admin</h1>
        <p style={{ color: 'var(--muted)' }}>Masuk sebagai {session.email}. {dbNote}</p></div>
        <LogoutButton />
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(([label, value, href]) => (
          <Link key={label} href={href} className="card p-6">
            <p className="font-display text-[42px] font-bold" style={{ color: 'var(--brand-green)' }}>{value}</p>
            <p className="font-medium">{label}</p>
          </Link>
        ))}
      </div>
      <p className="mt-8 text-sm" style={{ color: 'var(--muted)' }}>
        Fondasi admin tahap ini: login + rate limiter, ringkasan, daftar layanan/mitra/FAQ/lead/blog,
        pengaturan tampilan &amp; keamanan. CRUD penuh tiap modul adalah langkah berikutnya sesuai PRD.
      </p>
    </>
  );
}

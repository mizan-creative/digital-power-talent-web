import type { Metadata } from 'next';
import Link from 'next/link';
import { getSite, getTeam } from '@/server/data';
import { Reveal } from '@/components/Chrome';
export const metadata: Metadata = { title: 'Tentang Kami' };
export default async function Tentang() {
  const [site, team] = await Promise.all([getSite(), getTeam()]);
  return (
    <div className="container-dpt py-[68px]">
      <Reveal><p className="eyebrow">Tentang Kami</p>
      <h1 className="mt-3 text-[clamp(36px,6vw,68px)] font-semibold">Mitra digital untuk kebaikan yang berkelanjutan</h1>
      <p className="mt-6 max-w-3xl text-lg" style={{ color: 'var(--muted)' }}>
        PT. Digital Power Talent berfokus pada digital fundraising, digital marketing, dan konsultasi &amp;
        solusi IT untuk organisasi sosial dan bisnis.
      </p></Reveal>
      <section className="mt-[68px] grid gap-8 lg:grid-cols-[38.2fr_61.8fr]">
        <h2 className="text-[42px] font-semibold">Cerita asal</h2>
        <div className="space-y-4 text-lg" style={{ color: 'var(--muted)' }}>
          <p>Perusahaan ini berawal dari kebutuhan yayasan pesantren akan tata kelola sumber daya manusia dan imbalan tim yang lebih tertata serta berkeadilan.</p>
          <p>Dari kebutuhan itu, Digital Power Talent berkembang menjadi perusahaan jasa profesional yang membantu yayasan menyeimbangkan misi sosial, sistem kerja, pendapatan, dan pengelolaan tim.</p>
        </div>
      </section>
      <section className="mt-[68px] grid gap-5 md:grid-cols-2">
        <article className="card p-8" style={{ background: 'var(--mint-soft)' }}><span className="chip-num tone-green" aria-hidden>V</span><h2 className="mt-4 text-[26px] font-semibold">Visi</h2><p className="mt-3" style={{ color: 'var(--muted)' }}>{site.vision}</p></article>
        <article className="card p-8" style={{ background: 'var(--warm-soft)' }}><span className="chip-num tone-red" aria-hidden>M</span><h2 className="mt-4 text-[26px] font-semibold">Misi</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5" style={{ color: 'var(--muted)' }}>{site.missions.map(m => <li key={m}>{m}</li>)}</ol></article>
      </section>
      <section className="mt-[68px]">
        <h2 className="text-[42px] font-semibold">Nilai kami</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {site.values.map((v, i) => <div key={v} className="card p-6 font-display text-xl font-semibold" style={{ background: ['var(--brand-green-soft)', 'var(--brand-red-soft)', 'var(--warm-soft)', 'var(--mint-soft)'][i % 4] }}>{v}</div>)}
        </div>
      </section>
      <section className="mt-[68px]">
        <h2 className="text-[42px] font-semibold">Tim</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {team.map(t => (
            <article key={t.name} className="card p-7">
              <div className="flex h-16 w-16 items-center justify-center rounded-full font-display text-xl font-bold text-white" style={{ background: 'var(--brand-green)' }} aria-hidden>{t.name.charAt(0)}</div>
              <h3 className="mt-4 text-xl font-semibold">{t.name}</h3><p style={{ color: 'var(--muted)' }}>{t.position}</p>
            </article>
          ))}
        </div>
      </section>
      <Link href="/kontak" className="btn btn-primary mt-[68px]">Mulai Kolaborasi</Link>
    </div>
  );
}

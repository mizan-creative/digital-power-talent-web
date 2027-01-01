import Link from 'next/link';
import type React from 'react';
import { getSite, getStatistics, getPartners } from '@/server/data';
import { mainServices, services } from '@/lib/seed-data';
import { waLink, formatRupiah, unitLabel } from '@/lib/format';
import { Reveal } from '@/components/Chrome';
import { HeroChapters, ServicesLoop, HighlightCards, Ledger, PillProgress, FooterReveal, type Highlight } from '@/components/Immersive';

// Beranda gabungan: bentuk/warna brand DPT hijau-merah-putih minimalist
// corporate (dokumen), fitur immersive v14: hero bab scroll, layanan
// bernomor (001)-(012), kartu sorotan hover metadata, ledger statistik,
// marquee mitra, footer reveal, pill progres. Partikel logo tD tetap.
export default async function Home() {
  const [site, stats, partners] = await Promise.all([getSite(), getStatistics(), getPartners()]);
  const pick = (slug: string, motif: Highlight['motif']): Highlight => {
    const s = services.find(x => x.slug === slug)!;
    return { name: s.name, category: s.category, priceLabel: formatRupiah(s.price) + unitLabel(s.priceUnit, s.unitNote), href: `/produk-jasa/${s.slug}`, motif };
  };
  const highlights = [
    pick('setup-digital-fundraising-platform', 'rings'),
    pick('social-media-management', 'wave'),
    pick('marketing-system', 'window'),
    pick('ai-growth-system', 'stairs'),
  ];
  return (
    <>
      <PillProgress />
      <HeroChapters tagline={site.tagline} waHref={waLink('Halo PT. Digital Power Talent, saya ingin konsultasi gratis.')} />

      <section className="container-dpt py-[68px]" aria-labelledby="layanan-utama">
        <Reveal><p className="eyebrow">Layanan Utama</p>
        <h2 id="layanan-utama" className="mt-3 text-[clamp(30px,4vw,42px)] font-semibold">Tiga cara kami membantu</h2></Reveal>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {mainServices.map((s, i) => (
            <Reveal key={s.slug} delay={i * 90}>
              <article className={`card service-card h-full p-7 ${i === 1 ? 'tone-b lg:translate-y-6' : i === 2 ? 'tone-c' : ''}`}>
                <span className={`chip-num ${i === 1 ? 'tone-red' : i === 2 ? 'tone-warm' : 'tone-green'}`}>0{i + 1}</span>
                <h3 className="mt-4 text-[26px] font-semibold">{s.name}</h3>
                <p className="mt-3" style={{ color: 'var(--muted)' }}>{s.summary}</p>
                <Link className="link-arrow mt-5" href={`/layanan#${s.slug}`}>Pelajari layanan <span className="arr" aria-hidden>→</span></Link>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal><h3 className="mt-16 text-[clamp(26px,3.4vw,36px)] font-semibold">Dua belas layanan terpadu</h3></Reveal>
        <ServicesLoop />
      </section>

      <section className="section-mint py-[68px]" aria-labelledby="sorotan">
        <div className="container-dpt">
        <Reveal><p className="eyebrow">Sorotan</p>
        <h2 id="sorotan" className="mt-3 text-[clamp(30px,4vw,42px)] font-semibold">Paket yang paling sering dimulai</h2></Reveal>
        <HighlightCards items={highlights} />
        <p className="mt-12 text-sm" style={{ color: 'var(--muted)' }}><Link className="link-arrow" href="/produk-jasa">Lihat semua 13 paket <span className="arr" aria-hidden>→</span></Link></p>
        </div>
      </section>

      <section className="section-warm py-[68px]">
        <div className="container-dpt grid gap-8 lg:grid-cols-[38.2fr_61.8fr]">
          <Reveal><p className="eyebrow">Cerita Kami</p>
          <h2 className="mt-3 text-[clamp(30px,4vw,42px)] font-semibold">Berawal dari kebutuhan tata kelola yang berkeadilan</h2></Reveal>
          <Reveal delay={100}>
            <p className="text-lg" style={{ color: 'var(--muted)' }}>
              Digital Power Talent berkembang dari kebutuhan yayasan pesantren akan tata kelola SDM dan
              imbalan tim yang lebih tertata serta berkeadilan, menjadi perusahaan jasa profesional yang
              membantu yayasan menyeimbangkan misi sosial, sistem kerja, pendapatan, dan pengelolaan tim.
            </p>
            <Link className="link-arrow mt-5" href="/tentang">Tentang kami <span className="arr" aria-hidden>→</span></Link>
          </Reveal>
        </div>
      </section>

      <section className="section-deep py-[68px]" aria-label="Statistik perusahaan"
        style={{ '--muted': '#c4e2d0', '--line': 'rgb(255 255 255/.18)', '--ink': '#ffffff', '--brand-green': '#7fe0a8', '--brand-red': '#ffb3ab' } as React.CSSProperties}>
        <div className="container-dpt"><Ledger stats={stats} /></div>
      </section>

      <section className="py-[68px]" aria-labelledby="mitra">
        <div className="container-dpt">
          <Reveal><p className="eyebrow">Klien &amp; Mitra</p>
          <h2 id="mitra" className="mt-3 text-[clamp(30px,4vw,42px)] font-semibold">Dipercaya oleh 50+ Organisasi Terkemuka</h2></Reveal>
        </div>
        {[partners.row1, partners.row2].map((row, ri) => (
          <div key={ri} className="marquee mt-5">
            <div className={`marquee-track ${ri ? 'reverse' : ''}`}>
              {[...row, ...row].map((name, i) => (
                <span key={i} className="partner-chip whitespace-nowrap rounded-full px-6 py-3.5 font-display font-medium"
                  style={{ background: i % 4 === 1 ? 'var(--brand-red-soft)' : i % 4 === 3 ? 'var(--warm-soft)' : i % 4 === 2 ? 'var(--brand-green-soft)' : 'var(--bg)' }}>{name}</span>
              ))}
            </div>
          </div>
        ))}
        <p className="container-dpt mt-4 text-sm" style={{ color: 'var(--muted)' }}>
          Klien dan mitra yang telah bekerja sama dengan PT. Digital Power Talent.
        </p>
      </section>

      <section className="container-dpt pb-[68px]">
        <FooterReveal waHref={waLink('Halo, saya ingin konsultasi gratis dengan PT. Digital Power Talent.')} />
      </section>
    </>
  );
}

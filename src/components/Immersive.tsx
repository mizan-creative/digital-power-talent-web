'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ParticleLogo } from './Effects';

// Fitur v14 (immersive emotion-style) diadaptasi ke brand DPT hijau-merah-putih:
// hero bab-bab scroll, layanan bernomor center-active, kartu sorotan hover
// metadata, ledger statistik, pill nav/progres, footer reveal. Canvas 2D
// ringan, reduced-motion dihormati, mobile aman. Tanpa ungu.

const CHAPTERS = [
  { tag: 'PENDEKATAN', accent: 'var(--brand-green)', chip: 'var(--brand-green-soft)', titleA: 'Menggerakkan', titleB: 'kebaikan,', titleC: 'dengan cara digital.', body: 'Kami membantu yayasan, organisasi sosial, lembaga, dan bisnis bertumbuh melalui digital fundraising, digital marketing, serta konsultasi & solusi IT yang terukur.' },
  { tag: 'FUNDRAISING', accent: 'var(--brand-red)', chip: 'var(--brand-red-soft)', titleA: 'Amal & donasi', titleB: 'yang andal,', titleC: 'terukur hasilnya.', body: 'Strategi, landing page donasi, dan kampanye iklan dengan laporan real-time — setiap rupiah donasi tercatat dan transparan.' },
  { tag: 'MARKETING', accent: 'var(--warm)', chip: 'var(--warm-soft)', titleA: 'Kampanye kreatif', titleB: 'berbasis data,', titleC: 'bukan tebakan.', body: 'Social media management, branding, dan campaign management Meta, Google, dan TikTok Ads dengan analitik yang jelas.' },
  { tag: 'TEKNOLOGI', accent: 'var(--brand-green-dark)', chip: 'var(--mint)', titleA: 'Sistem yang aman', titleB: 'dan andal', titleC: 'menopang misi.', body: 'Konsultasi keamanan informasi, identitas digital, pengolahan data, IT support, sampai pengembangan website dan aplikasi.' },
  { tag: 'DAMPAK', accent: 'var(--coral)', chip: 'var(--brand-red-soft)', titleA: 'Layanan lengkap', titleB: 'dari hulu', titleC: 'ke hilir.', body: 'Satu mitra untuk fundraising, marketing, dan IT — agar organisasi Anda fokus pada misi, kami yang mengurus digitalnya.' },
];

export function HeroChapters({ tagline, waHref }: { tagline: string; waHref: string }) {
  const wrapRef = useRef<HTMLElement>(null);
  const [chapter, setChapter] = useState(0);
  const [progress, setProgress] = useState(0);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setReduced(true); return; }
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = wrapRef.current; if (!el) return;
        const rect = el.getBoundingClientRect();
        const total = el.offsetHeight - innerHeight;
        const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
        setProgress(p);
        setChapter(Math.min(CHAPTERS.length - 1, Math.floor(p * CHAPTERS.length)));
      });
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); };
  }, []);
  const c = CHAPTERS[chapter];
  const inner = (
    <div className="container-dpt grid items-center gap-[42px] lg:grid-cols-[61.8fr_38.2fr]">
      <div>
        <p className="eyebrow">{tagline}</p>
        <p className="mt-4"><span className="chapter-accent inline-block rounded-full px-4 py-1.5 font-mono text-sm font-semibold" style={{ color: c.accent, background: c.chip }}>[{String(chapter + 1).padStart(2, '0')}] {c.tag}</span></p>
        <h1 key={chapter} className="chapter-headline mt-3 text-[clamp(44px,8vw,92px)] font-semibold leading-[1.04]">
          {c.titleA}<br /><span className="chapter-accent" style={{ color: c.accent }}>{c.titleB}</span><br />{c.titleC}
        </h1>
        <p key={`b${chapter}`} className="chapter-body mt-6 max-w-xl text-lg" style={{ color: 'var(--muted)' }}>{c.body}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="btn btn-primary" href={waHref} target="_blank" rel="noreferrer">Konsultasi Gratis via WhatsApp <span className="arr" aria-hidden>→</span></a>
          <Link className="btn btn-outline" href="/layanan">Lihat Layanan</Link>
        </div>
        <div className="mt-10 flex items-center gap-3" aria-hidden>
          {CHAPTERS.map((ch, i) => (
            <span key={ch.tag} className="h-1 rounded-full transition-all duration-500" style={{ width: i === chapter ? 42 : 16, background: i === chapter ? CHAPTERS[i].accent : 'var(--line)' }} />
          ))}
          <span className="font-mono text-xs" style={{ color: 'var(--muted)' }}>{Math.round(progress * 100)}%</span>
        </div>
      </div>
      <div className="chapter-logo" style={{ transform: reduced ? undefined : `translateY(${(progress - 0.5) * -36}px) scale(${1 + progress * 0.06})` }}>
        <ParticleLogo />
      </div>
    </div>
  );
  if (reduced) return <section className="hero-paper py-[68px]">{inner}</section>;
  return (
    <section ref={wrapRef} className="hero-paper relative" style={{ height: '340vh' }} aria-label="Pengantar Digital Power Talent">
      <div className="sticky top-0 flex min-h-screen items-center overflow-hidden py-[84px]">
        <span aria-hidden className="dot-grid absolute right-0 top-0 h-[46%] w-[42%] opacity-70" style={{ maskImage: 'linear-gradient(215deg,#000 30%,transparent 78%)', WebkitMaskImage: 'linear-gradient(215deg,#000 30%,transparent 78%)' }} />
        <span aria-hidden className="absolute -left-32 bottom-[-120px] h-80 w-80 rounded-full" style={{ background: 'var(--brand-red-soft)' }} />
        <span aria-hidden className="absolute right-[8%] top-[10%] h-24 w-24 rounded-full border-[14px]" style={{ borderColor: 'var(--mint)' }} />
        <div className="relative w-full">{inner}</div>
      </div>
    </section>
  );
}

const SUB_SERVICES = [
  'Strategi Fundraising', 'Manajemen Campaign', 'Akuisisi Donatur', 'Database Donatur',
  'Pelaporan & Analitik', 'Social Media Management', 'Branding & Konten', 'SEO & SEM',
  'Email & Influencer Marketing', 'Website & Aplikasi', 'Cloud & Keamanan', 'IT Support & Pelatihan',
];

export function ServicesLoop() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);
  useEffect(() => {
    if (paused || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setActive(a => (a + 1) % SUB_SERVICES.length), 2200);
    return () => clearInterval(t);
  }, [paused]);
  return (
    <ul ref={listRef} className="mt-8 border-t" style={{ borderColor: 'var(--line)' }} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      {SUB_SERVICES.map((name, i) => {
        const on = i === active;
        return (
          <li key={name} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}
            className="flex items-baseline gap-5 rounded-r-2xl border-b px-3 py-4 transition-all duration-500"
            style={{ borderColor: 'var(--line)', opacity: on ? 1 : 0.42, transform: on ? 'translateX(10px)' : 'none', background: on ? (i % 3 === 1 ? 'var(--brand-red-soft)' : i % 3 === 2 ? 'var(--warm-soft)' : 'var(--brand-green-soft)') : 'transparent' }}>
            <span className="font-mono text-sm" style={{ color: 'var(--brand-red)' }}>({String(i + 1).padStart(3, '0')})</span>
            <Link href="/layanan" className="font-display text-[clamp(22px,4vw,40px)] font-semibold leading-tight">{name}</Link>
            <span aria-hidden className="ml-auto text-2xl transition-opacity duration-500" style={{ color: 'var(--brand-green)', opacity: on ? 1 : 0 }}>→</span>
          </li>
        );
      })}
    </ul>
  );
}

export interface Highlight { name: string; category: string; priceLabel: string; href: string; motif: 'rings' | 'wave' | 'window' | 'stairs' }
const HIGHLIGHT_TONES = [
  { bg: 'var(--green-deep)', fg: '#ffffff', sub: 'rgb(255 255 255/.78)', ghost: 'rgb(255 255 255/.14)' },
  { bg: 'var(--brand-red)', fg: '#ffffff', sub: 'rgb(255 255 255/.82)', ghost: 'rgb(255 255 255/.16)' },
  { bg: 'var(--mint)', fg: 'var(--green-deep)', sub: 'rgb(5 61 34/.72)', ghost: 'rgb(5 61 34/.10)' },
  { bg: '#f6dfc2', fg: '#5c3410', sub: 'rgb(92 52 16/.72)', ghost: 'rgb(92 52 16/.10)' },
];
export function HighlightCards({ items }: { items: Highlight[] }) {
  return (
    <div className="mt-8 grid gap-5 md:grid-cols-2">
      {items.map((it, i) => {
        const tone = HIGHLIGHT_TONES[i % HIGHLIGHT_TONES.length];
        return (
        <Link key={it.href} href={it.href} className={`highlight-card group relative block overflow-hidden rounded-[26px] ${i % 2 ? 'md:translate-y-8' : ''}`}
          style={{ minHeight: 320, background: tone.bg, color: tone.fg }}>
          <span aria-hidden className={`motif motif-${it.motif}`} style={{ opacity: 0.35 }} />
          <span aria-hidden className="absolute right-5 top-3 font-display text-[110px] font-bold leading-none" style={{ color: tone.ghost }}>{String(i + 1).padStart(2, '0')}</span>
          <span className="absolute inset-x-0 bottom-0 p-7">
            <span className="font-mono text-xs tracking-[.2em]" style={{ color: tone.sub }}>DPT /{String(i + 1).padStart(2, '0')} — {it.category.toUpperCase()}</span>
            <span className="mt-2 block font-display text-[clamp(26px,3.4vw,38px)] font-semibold leading-tight">{it.name}</span>
            <span className="highlight-meta mt-4 flex flex-wrap gap-x-6 gap-y-1 font-mono text-sm" style={{ color: tone.sub }}>
              <span>{it.priceLabel}</span><span>Lihat detail <span className="arr" aria-hidden>→</span></span>
            </span>
          </span>
        </Link>
        );
      })}
    </div>
  );
}

export function Ledger({ stats }: { stats: { label: string; value: string }[] }) {
  const [active, setActive] = useState(1);
  const [count, setCount] = useState(0);
  const countRef = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = countRef.current; if (!el) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setCount(120); return; }
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / 1400);
        setCount(Math.round(120 * (1 - (1 - p) ** 3)));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  const rows = [...stats, { label: 'Layanan Terpadu', value: '12' }, { label: 'Paket Katalog', value: '13' }];
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[38.2fr_61.8fr]">
      <div>
        <p className="eyebrow">Pengakuan</p>
        <p ref={countRef} className="mt-3 font-display text-[clamp(72px,12vw,150px)] font-bold leading-none" style={{ color: 'var(--brand-green)' }}>{count}+</p>
        <p className="mt-2 font-mono text-sm tracking-[.25em]" style={{ color: 'var(--muted)' }}>TOTAL PROYEK SELESAI</p>
      </div>
      <ul className="border-t" style={{ borderColor: 'var(--line)' }}>
        {rows.map((r, i) => (
          <li key={r.label} onMouseEnter={() => setActive(i)}
            className="flex items-baseline justify-between gap-6 border-b py-4 transition-all duration-500"
            style={{ borderColor: 'var(--line)', opacity: i === active ? 1 : 0.45 }}>
            <span className="font-display text-xl font-semibold">{r.label}</span>
            <span className="font-display text-[34px] font-bold" style={{ color: i === active ? 'var(--brand-red)' : 'var(--ink)' }}>{r.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PillProgress() {
  const [pct, setPct] = useState(0);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - innerHeight;
        setPct(max > 0 ? Math.min(100, Math.round((scrollY / max) * 100)) : 0);
        const footer = document.querySelector('footer');
        setHidden(!!footer && footer.getBoundingClientRect().top < innerHeight * 0.85);
      });
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', onScroll); };
  }, []);
  return (
    <div aria-hidden className="fixed bottom-5 left-1/2 z-40 -translate-x-1/2 transition-all duration-500"
      style={{ opacity: hidden ? 0 : 1, transform: `translate(-50%, ${hidden ? 24 : 0}px)`, pointerEvents: 'none' }}>
      <div className="flex items-center gap-3 rounded-full px-5 py-2.5 text-white shadow-lg" style={{ background: 'var(--brand-green-dark)' }}>
        <span className="font-display text-sm font-semibold">Digital Power Talent</span>
        <span className="h-1 w-16 overflow-hidden rounded-full bg-white/30"><span className="block h-full bg-white transition-all duration-200" style={{ width: `${pct}%` }} /></span>
        <span className="font-mono text-xs">{pct}%</span>
      </div>
    </div>
  );
}

export function FooterReveal({ waHref }: { waHref: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className="relative overflow-hidden rounded-[26px] px-[42px] py-[68px] text-center text-white"
      style={{ background: 'var(--green-deep)' }}>
      <span aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full" style={{ background: 'var(--brand-red)' }} />
      <span aria-hidden className="dot-grid absolute bottom-0 left-0 h-40 w-64 opacity-50" style={{ maskImage: 'linear-gradient(45deg,#000,transparent 75%)', WebkitMaskImage: 'linear-gradient(45deg,#000,transparent 75%)' }} />
      <p className="font-mono text-xs tracking-[.3em] text-white/70">TERUS SCROLL (LANJUT UNTUK MEMBUKA) [ HALAMAN BERIKUTNYA ]</p>
      <h2 className="mx-auto mt-6 max-w-3xl text-[clamp(34px,6vw,68px)] font-semibold leading-[1.08]"
        style={{ opacity: shown ? 1 : 0, transform: shown ? 'none' : 'translateY(42px)', transition: 'opacity .9s ease, transform .9s ease' }}>
        Siap memulai transformasi digital organisasi Anda?
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-white/90">Ceritakan kebutuhan Anda. Konsultasi awal gratis, tanpa kewajiban.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a className="btn bg-white text-black" href={waHref} target="_blank" rel="noreferrer">Hubungi via WhatsApp</a>
        <Link className="btn border border-white/60 text-white" href="/kontak" aria-label="Ke halaman kontak">Kontak →</Link>
      </div>
    </div>
  );
}

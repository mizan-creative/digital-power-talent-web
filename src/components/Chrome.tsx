'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Logo from './Logo';
import { useCart } from './CartProvider';

const NAV = [
  ['Beranda', '/'], ['Tentang Kami', '/tentang'], ['Layanan', '/layanan'],
  ['Produk Jasa', '/produk-jasa'], ['Blog', '/blog'],
  ['Karir', 'https://app.digitalpowertalent.com/job-vacancies'],
  ['FAQ', '/faq'], ['Kontak', '/kontak'],
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [hideForFooter, setHideForFooter] = useState(false);
  // Header menyingkir saat footer reveal/footer masuk layar (ala v14).
  useEffect(() => {
    const onScroll = () => {
      const footer = document.querySelector('footer');
      setHideForFooter(!!footer && footer.getBoundingClientRect().top < innerHeight * 0.9);
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);
  const [lang, setLang] = useState<'id' | 'en'>('id');
  const { items } = useCart();
  useEffect(() => {
    const saved = localStorage.getItem('dpt-theme');
    if (saved === 'dark' || (!saved && matchMedia('(prefers-color-scheme: dark)').matches)) document.documentElement.classList.add('dark');
    const l = localStorage.getItem('dpt-lang'); if (l === 'en') setLang('en');
  }, []);
  const toggleTheme = () => {
    const dark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('dpt-theme', dark ? 'dark' : 'light');
  };
  const toggleLang = () => {
    const next = lang === 'id' ? 'en' : 'id'; setLang(next); localStorage.setItem('dpt-lang', next);
    document.documentElement.lang = next;
    // Terjemahan konten DB menyusul.
    // Fondasi: pemilih bahasa + fallback Indonesia yang jelas.
  };
  return (
    <header className="sticky top-0 z-40 border-b backdrop-blur transition-transform duration-500" style={{ borderColor: 'var(--line)', background: 'color-mix(in srgb, var(--bg) 88%, transparent)', transform: hideForFooter && !open ? 'translateY(-110%)' : 'none' }}>
      <div className="container-dpt flex min-h-[72px] items-center justify-between gap-4">
        <Link href="/" aria-label="Beranda PT. Digital Power Talent"><Logo /></Link>
        <nav className="hidden items-center gap-5 text-sm font-medium xl:flex" aria-label="Navigasi utama">
          {NAV.map(([label, href]) => href.startsWith('http')
            ? <a key={label} href={href} target="_blank" rel="noreferrer" className="nav-link">{label} ↗</a>
            : <Link key={label} href={href} className="nav-link">{label}</Link>)}
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={toggleLang} className="btn btn-outline !min-h-[44px] !px-3 text-sm" aria-label="Ganti bahasa">{lang === 'id' ? 'ID' : 'EN'}</button>
          <button onClick={toggleTheme} className="btn btn-outline !px-3 text-sm" aria-label="Mode terang/gelap">◐</button>
          <Link href="/daftar-minat" className="btn btn-outline !px-3 text-sm" aria-label={`Daftar minat, ${items.length} layanan`}>
            Daftar Minat{items.length ? ` (${items.length})` : ''}
          </Link>
          <Link href="/kontak" className="btn btn-primary hidden sm:inline-flex">Hubungi Kami</Link>
          <button className="btn btn-outline !px-3 xl:hidden" aria-expanded={open} aria-label="Buka menu" onClick={() => setOpen(!open)}>☰</button>
        </div>
      </div>
      {open && (
        <nav className="container-dpt grid gap-1 pb-4 xl:hidden" aria-label="Menu HP">
          {NAV.map(([label, href]) => href.startsWith('http')
            ? <a key={label} href={href} target="_blank" rel="noreferrer" className="rounded-lg px-3 py-3 font-medium" onClick={() => setOpen(false)}>{label} ↗</a>
            : <Link key={label} href={href} className="rounded-lg px-3 py-3 font-medium" onClick={() => setOpen(false)}>{label}</Link>)}
          <Link href="/kontak" className="btn btn-primary mt-2" onClick={() => setOpen(false)}>Hubungi Kami</Link>
        </nav>
      )}
    </header>
  );
}

export function Footer({ site }: { site: { email: string; phone: string; address: string; operatingHours: string; instagramUrl: string; mapsUrl: string } }) {
  return (
    <footer className="mt-[68px] border-t" style={{ borderColor: 'var(--line)', background: 'var(--mint-soft)' }}>
      <div className="container-dpt grid gap-[42px] py-[68px] md:grid-cols-[61.8fr_38.2fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xl" style={{ color: 'var(--muted)' }}>
            Mitra transformasi digital untuk yayasan, organisasi sosial, lembaga, dan bisnis:
            digital fundraising, digital marketing, serta konsultasi &amp; solusi IT.
          </p>
          <p className="mt-4 text-sm">
            <a className="font-semibold underline" href={site.instagramUrl} target="_blank" rel="noreferrer">Instagram</a>
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <h3 className="font-semibold">Layanan</h3>
            <ul className="mt-3 grid gap-2 text-sm" style={{ color: 'var(--muted)' }}>
              <li><Link href="/layanan#digital-fundraising">Digital Fundraising</Link></li>
              <li><Link href="/layanan#digital-marketing">Digital Marketing</Link></li>
              <li><Link href="/layanan#konsultasi-it-solutions">Konsultasi &amp; IT Solutions</Link></li>
              <li><Link href="/produk-jasa">Produk Jasa</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold">Kontak</h3>
            <ul className="mt-3 grid gap-2 text-sm" style={{ color: 'var(--muted)' }}>
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><a href={`tel:+62${site.phone.replace(/^0/, '')}`}>{site.phone}</a></li>
              <li>{site.operatingHours}</li>
              <li><a className="underline" href={site.mapsUrl} target="_blank" rel="noreferrer">{site.address}</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t" style={{ borderColor: 'var(--line)' }}>
        <div className="container-dpt flex flex-wrap items-center justify-between gap-3 py-4 text-sm" style={{ color: 'var(--muted)' }}>
          <span>© {new Date().getFullYear()} PT. Digital Power Talent</span>
          <span className="flex gap-4">
            <Link href="/syarat-ketentuan">Syarat &amp; Ketentuan</Link>
            <Link href="/disclaimer">Disclaimer Sistem</Link>
            <Link href="/privasi">Kebijakan Privasi</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}

export function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return <div ref={ref} className="reveal" style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

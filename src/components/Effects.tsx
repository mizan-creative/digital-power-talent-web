'use client';
import { useEffect, useRef, useState } from 'react';
import Logo from './Logo';

// Loading hitam polos: lockup tengah, bar 1px bawah memanjang mengikuti persen,
// tombol Masuk sesudah 100%, tanpa suara (desain.md pembaruan 31 Des 2026).
export function LoadingGate() {
  const [pct, setPct] = useState(0);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    if (sessionStorage.getItem('dpt-entered')) { setGone(true); return; }
    document.body.style.overflow = 'hidden';
    const t = setInterval(() => setPct(p => {
      const next = Math.min(100, p + Math.ceil(Math.random() * 9));
      if (next >= 100) clearInterval(t);
      return next;
    }), 90);
    return () => { clearInterval(t); document.body.style.overflow = ''; };
  }, []);
  if (gone) return null;
  // Gerbang suara persisten ala v14: tetap di tengah sampai dipilih,
  // tanpa auto-enter. "Dengan suara" memutar chime lembut WebAudio.
  const enter = (withSound: boolean) => {
    sessionStorage.setItem('dpt-entered', '1');
    sessionStorage.setItem('dpt-sound', withSound ? 'on' : 'off');
    document.body.style.overflow = ''; setGone(true);
    if (withSound) {
      try {
        const ac = new AudioContext();
        [523.25, 659.25, 783.99].forEach((f, i) => {
          const o = ac.createOscillator(), g = ac.createGain();
          o.frequency.value = f; o.type = 'sine';
          g.gain.setValueAtTime(0.0001, ac.currentTime + i * 0.12);
          g.gain.exponentialRampToValueAtTime(0.08, ac.currentTime + i * 0.12 + 0.04);
          g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + i * 0.12 + 0.7);
          o.connect(g).connect(ac.destination); o.start(ac.currentTime + i * 0.12); o.stop(ac.currentTime + i * 0.12 + 0.75);
        });
      } catch { /* suara opsional */ }
    }
  };
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black text-white" role="dialog" aria-label="Memuat website PT. Digital Power Talent">
      <div className="[&_span]:!text-white"><Logo size={72} /></div>
      <p className="mt-6 text-center font-display text-lg">Menggerakkan kebaikan,<br />dengan cara digital.</p>
      {pct >= 100 && (
        <div className="mt-10 flex flex-wrap justify-center gap-3 px-6">
          <button onClick={() => enter(true)} className="btn bg-white text-black" autoFocus>Masuk dengan suara</button>
          <button onClick={() => enter(false)} className="btn border border-white/50 text-white">Tanpa suara</button>
        </div>
      )}
      <div className="absolute inset-x-0 bottom-0">
        <div className="flex justify-between px-4 pb-2 text-[11px] tracking-[.25em] text-white/70">
          <span>PENGALAMAN SEDANG MEMUAT</span><span>MOHON TUNGGU</span>
          <span style={{ color: 'var(--brand-red)' }}>{String(pct).padStart(3, '0')}%</span><span>DARI 100%</span>
        </div>
        <div className="h-px bg-white/20"><div className="h-px bg-white transition-all duration-150" style={{ width: `${pct}%` }} /></div>
      </div>
    </div>
  );
}

// Pita/asap cahaya hijau-putih lebar sangat blur mengikuti jalur mouse dengan
// damping; ekor membesar/memudar, hilang saat diam. Di belakang teks/tombol.
export function CursorRibbon() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || matchMedia('(pointer: coarse)').matches) return;
    const canvas = ref.current!; const ctx = canvas.getContext('2d')!;
    let w = canvas.width = innerWidth, h = canvas.height = innerHeight;
    const onResize = () => { w = canvas.width = innerWidth; h = canvas.height = innerHeight; };
    addEventListener('resize', onResize);
    const pts: { x: number; y: number; life: number }[] = [];
    let tx = -999, ty = -999, cx = -999, cy = -999, raf = 0;
    const onMove = (e: PointerEvent) => { tx = e.clientX; ty = e.clientY; };
    addEventListener('pointermove', onMove);
    const tick = () => {
      cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08; // damping, tertinggal smooth
      if (tx > -100) pts.push({ x: cx, y: cy, life: 1 });
      ctx.clearRect(0, 0, w, h);
      for (let i = pts.length - 1; i >= 0; i--) {
        const p = pts[i]; p.life -= 0.012;
        if (p.life <= 0) { pts.splice(i, 1); continue; }
        const age = 1 - p.life;
        const r = 60 + age * 190; // ekor membesar & menyebar
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
        grad.addColorStop(0, `rgba(47,191,113,${0.055 * p.life})`);
        grad.addColorStop(0.55, `rgba(180,240,205,${0.028 * p.life})`);
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.fill();
      }
      if (pts.length > 90) pts.splice(0, pts.length - 90);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', onResize); removeEventListener('pointermove', onMove); };
  }, []);
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-0" style={{ filter: 'blur(28px)' }} />;
}

// Logo tD partikel hijau-merah di hero: bentuk logo tetap terbaca sebagai tD,
// titik-titiknya hidup seperti partikel emotion — menghindar dari kursor/jari
// lalu kembali berpegas ke posisi rumahnya, napas idle halus, glow hijau
// lembut. Canvas 2D ringan (bukan WebGL), reduced-motion = gambar statis.
export function ParticleLogo() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!; const ctx = canvas.getContext('2d')!;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = matchMedia('(pointer: coarse)').matches;
    const W = 520, H = 420;
    const dpr = Math.min(devicePixelRatio || 1, coarse ? 1.5 : 2);
    canvas.width = W * dpr; canvas.height = H * dpr; ctx.scale(dpr, dpr);
    // Titik rumah membentuk batang t (hijau) + lengkung D (merah) — persis
    // siluet logo tD; partikel selalu berpegas pulang ke titik ini.
    type P = { hx: number; hy: number; x: number; y: number; vx: number; vy: number; c: string; ph: number; r: number };
    const pts: P[] = [];
    const gap = coarse ? 11 : 8.5;
    const GREENS = ['#0a8a3c', '#18b558', '#2fbf71', '#066b2e', '#57cc8a'];
    const REDS = ['#c1272d', '#e0343c', '#e05252', '#9c1c22', '#ef7a6b'];
    const add = (x: number, y: number, c: string) => pts.push({
      hx: x, hy: y, x, y, vx: 0, vy: 0,
      c: (c === '#18b558' ? GREENS : REDS)[Math.abs(Math.round(x * 7 + y * 13)) % 5],
      ph: Math.random() * Math.PI * 2, r: 2.1 + Math.random() * 1.1,
    });
    for (let y = 60; y < 360; y += gap) for (let x = 150; x < 196; x += gap) add(x, y, '#18b558');
    for (let x = 112; x < 234; x += gap) for (let y = 118; y < 156; y += gap) add(x, y, '#18b558');
    for (let a = -Math.PI / 2; a <= Math.PI / 2; a += gap / 150) for (let r = 106; r < 154; r += gap + 1)
      add(238 + Math.cos(a) * r, 210 + Math.sin(a) * r * 1.18, '#e0343c');
    for (let y = 60; y < 360; y += gap) for (let x = 224; x < 264; x += gap) add(x, y, '#e0343c');
    // Kursor/jari dalam koordinat canvas; -9999 = tidak ada.
    let px = -9999, py = -9999, raf = 0, running = true, visible = true;
    const toLocal = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      px = (clientX - rect.left) * (W / rect.width);
      py = (clientY - rect.top) * (H / rect.height);
    };
    const onMove = (e: PointerEvent) => toLocal(e.clientX, e.clientY);
    const onLeave = () => { px = -9999; py = -9999; };
    addEventListener('pointermove', onMove, { passive: true });
    addEventListener('pointerdown', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; }, { threshold: 0.05 });
    io.observe(canvas);
    const R = coarse ? 95 : 115; // radius pengaruh kursor
    const draw = (t: number) => {
      if (!running) return;
      raf = requestAnimationFrame(draw);
      if (!visible && !reduced) return; // hemat baterai saat di luar layar
      ctx.clearRect(0, 0, W, H);
      // Glow hijau lembut di belakang logo, bernapas pelan.
      const breathe = reduced ? 0 : Math.sin(t / 1600) * 0.035;
      const glow = ctx.createRadialGradient(268, 212, 10, 268, 212, 225);
      glow.addColorStop(0, `rgba(47,191,113,${0.20 + breathe})`);
      glow.addColorStop(0.55, `rgba(47,191,113,${0.12 + breathe / 2})`);
      glow.addColorStop(1, 'rgba(47,191,113,0)');
      ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
      for (const p of pts) {
        // Rumah ikut bernapas sangat halus supaya logo terasa hidup tapi
        // bentuk tD tidak pernah berubah.
        const hx = p.hx + (reduced ? 0 : Math.sin(t / 1300 + p.ph) * 1.6);
        const hy = p.hy + (reduced ? 0 : Math.cos(t / 1500 + p.ph * 1.3) * 1.6);
        if (!reduced) {
          // Pegas pulang + redaman.
          p.vx += (hx - p.x) * 0.045; p.vy += (hy - p.y) * 0.045;
          // Tolakan kursor/jari: makin dekat makin kuat, berputar sedikit
          // (swirl) supaya terasa seperti partikel emotion.
          const dx = p.x - px, dy = p.y - py, d2 = dx * dx + dy * dy;
          if (d2 < R * R && d2 > 0.01) {
            const d = Math.sqrt(d2), f = (1 - d / R) ** 2 * 3.4;
            p.vx += (dx / d) * f + (-dy / d) * f * 0.35;
            p.vy += (dy / d) * f + (dx / d) * f * 0.35;
          }
          p.vx *= 0.86; p.vy *= 0.86;
          p.x += p.vx; p.y += p.vy;
        } else { p.x = hx; p.y = hy; }
        const speed = Math.min(1, Math.hypot(p.vx, p.vy) / 6);
        ctx.globalAlpha = 0.82 + speed * 0.18;
        ctx.fillStyle = p.c;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r + speed * 0.9, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (reduced) { running = false; cancelAnimationFrame(raf); }
    };
    raf = requestAnimationFrame(draw);
    return () => {
      running = false; cancelAnimationFrame(raf); io.disconnect();
      removeEventListener('pointermove', onMove);
      removeEventListener('pointerdown', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);
  return <canvas ref={ref} role="img" aria-label="Logo tD Digital Power Talent dari partikel hijau dan merah yang bergerak mengikuti kursor" className="mx-auto w-full max-w-[520px]" style={{ aspectRatio: '520 / 420', touchAction: 'pan-y' }} />;
}

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [log, setLog] = useState<{ from: string; text: string }[]>([]);
  const [input, setInput] = useState('');
  const send = async () => {
    const q = input.trim(); if (!q) return;
    setInput(''); setLog(l => [...l, { from: 'Anda', text: q }]);
    try {
      const r = await fetch('/api/chatbot', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: q }) });
      const d = await r.json();
      setLog(l => [...l, { from: 'DPT', text: d.reply || 'Maaf, silakan hubungi kami via WhatsApp.' }]);
    } catch { setLog(l => [...l, { from: 'DPT', text: 'Maaf, terjadi kendala. Silakan hubungi kami via WhatsApp atau form kontak.' }]); }
  };
  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="card mb-3 flex h-[420px] w-[min(360px,calc(100vw-40px))] flex-col p-4" role="dialog" aria-label="Chatbot Digital Power Talent">
          <div className="flex items-center justify-between"><strong className="font-display">Tanya DPT</strong>
            <button onClick={() => setOpen(false)} aria-label="Tutup chatbot" className="min-h-[44px] min-w-[44px]">✕</button></div>
          <div className="flex-1 space-y-3 overflow-y-auto py-3 text-sm">
            {log.length === 0 && <p style={{ color: 'var(--muted)' }}>Halo, tanyakan layanan, harga, atau cara memulai. Bila belum yakin, kami arahkan ke WhatsApp/form.</p>}
            {log.map((m, i) => <p key={i}><strong>{m.from}:</strong> {m.text}</p>)}
          </div>
          <div className="flex gap-2">
            <input className="input" value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} placeholder="Tulis pertanyaan…" aria-label="Pertanyaan untuk chatbot" />
            <button className="btn btn-primary" onClick={send}>Kirim</button>
          </div>
        </div>
      )}
      <button className="btn btn-primary shadow-lg" onClick={() => setOpen(!open)} aria-expanded={open}>Chatbot AI</button>
    </div>
  );
}

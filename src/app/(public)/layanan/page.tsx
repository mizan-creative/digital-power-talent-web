import type { Metadata } from 'next';
import { mainServices } from '@/lib/seed-data';
import { waLink } from '@/lib/format';
import { Reveal } from '@/components/Chrome';
export const metadata: Metadata = { title: 'Layanan' };
export default function Layanan() {
  return (
    <div className="container-dpt py-[68px]">
      <Reveal><p className="eyebrow">Layanan</p>
      <h1 className="mt-3 text-[clamp(36px,6vw,68px)] font-semibold">Layanan yang menumbuhkan organisasi</h1></Reveal>
      <div className="mt-[68px] space-y-[68px]">
        {mainServices.map((s, i) => (
          <section key={s.slug} id={s.slug} className="grid scroll-mt-28 gap-8 lg:grid-cols-[38.2fr_61.8fr]">
            <Reveal>
              <span className={`chip-num ${i === 1 ? 'tone-red' : i === 2 ? 'tone-warm' : 'tone-green'}`}>0{i + 1}</span>
              <h2 className="mt-2 text-[42px] font-semibold">{s.name}</h2>
              <p className="mt-4 text-lg" style={{ color: 'var(--muted)' }}>{s.summary}</p>
              <a className="btn btn-primary mt-6" href={waLink(`Halo, saya ingin konsultasi layanan ${s.name}.`)} target="_blank" rel="noreferrer">Konsultasi {s.name}</a>
            </Reveal>
            <Reveal delay={100}><ul className={`card service-card divide-y p-2 ${i === 1 ? 'tone-b' : i === 2 ? 'tone-c' : ''}`} style={{ borderColor: 'var(--line)' }}>
              {s.points.map(p => <li key={p} className="flex gap-3 px-5 py-4"><span aria-hidden style={{ color: 'var(--brand-green)' }}>✓</span>{p}</li>)}
            </ul></Reveal>
          </section>
        ))}
      </div>
    </div>
  );
}

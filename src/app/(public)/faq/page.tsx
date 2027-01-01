import type { Metadata } from 'next';
import { getFaqs } from '@/server/data';
import { Reveal } from '@/components/Chrome';
export const metadata: Metadata = { title: 'FAQ' };
export default async function Faq() {
  const faqs = await getFaqs();
  return (
    <div className="container-dpt max-w-4xl py-[68px]">
      <Reveal><p className="eyebrow">FAQ</p>
      <h1 className="mt-3 text-[clamp(36px,6vw,68px)] font-semibold">Pertanyaan yang sering diajukan</h1></Reveal>
      <div className="mt-10 space-y-4">
        {faqs.map(f => (
          <details key={f.question} className="card group p-6">
            <summary className="cursor-pointer list-none font-display text-lg font-semibold marker:hidden">
              {f.question}<span className="float-right" aria-hidden>+</span>
            </summary>
            <p className="mt-3" style={{ color: 'var(--muted)' }}>{f.answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

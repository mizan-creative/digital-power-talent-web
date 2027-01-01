import type { Metadata } from 'next';
import { getSite } from '@/server/data';
import LeadForm from '@/components/LeadForm';
import { waLink } from '@/lib/format';
export const metadata: Metadata = { title: 'Kontak' };
export default async function Kontak({ searchParams }: { searchParams: Promise<{ layanan?: string }> }) {
  const [site, sp] = await Promise.all([getSite(), searchParams]);
  return (
    <div className="container-dpt py-[68px]">
      <p className="eyebrow">Kontak</p>
      <h1 className="mt-3 text-[clamp(36px,6vw,68px)] font-semibold">Mari berdiskusi</h1>
      <div className="mt-10 grid gap-8 lg:grid-cols-[38.2fr_61.8fr]">
        <div className="space-y-5">
          <div className="card p-7">
            <h2 className="font-display text-xl font-semibold">Kantor</h2>
            <p className="mt-3" style={{ color: 'var(--muted)' }}>{site.address}</p>
            <a className="mt-3 inline-block font-semibold underline" href={site.mapsUrl} target="_blank" rel="noreferrer">Buka di Google Maps</a>
            <p className="mt-4" style={{ color: 'var(--muted)' }}>{site.operatingHours}</p>
          </div>
          <div className="card p-7">
            <h2 className="font-display text-xl font-semibold">Hubungi langsung</h2>
            <p className="mt-3"><a className="underline" href={`mailto:${site.email}`}>{site.email}</a></p>
            <p className="mt-1"><a className="underline" href={`tel:+62${site.phone.replace(/^0/, '')}`}>{site.phone}</a></p>
            <a className="btn btn-primary mt-5" href={waLink('Halo PT. Digital Power Talent, saya ingin konsultasi.')} target="_blank" rel="noreferrer">Chat WhatsApp</a>
          </div>
        </div>
        <LeadForm defaultSubject={sp.layanan ?? ''} />
      </div>
    </div>
  );
}

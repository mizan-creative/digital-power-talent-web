'use client';
import { useState } from 'react';
const SUBJECTS = ['Konsultasi Digital Fundraising', 'Konsultasi Digital Marketing', 'Konsultasi IT Solutions', 'Kemitraan', 'Lainnya'];
export default function LeadForm({ defaultSubject = '', serviceSlugs = [], compact = false }: { defaultSubject?: string; serviceSlugs?: string[]; compact?: boolean }) {
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle');
  const [msg, setMsg] = useState('');
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); setState('sending');
    const fd = new FormData(e.currentTarget);
    const body = Object.fromEntries(fd.entries());
    try {
      const r = await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...body, serviceSlugs }) });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || 'Gagal mengirim.');
      setState('ok'); setMsg(d.message || 'Terima kasih, permintaan Anda terkirim.'); e.currentTarget.reset();
    } catch (err) { setState('error'); setMsg(err instanceof Error ? err.message : 'Gagal mengirim.'); }
  };
  return (
    <form onSubmit={submit} className="card grid gap-4 p-7" aria-label="Form konsultasi">
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label htmlFor="lf-name">Nama *</label><input id="lf-name" name="name" required className="input mt-1" autoComplete="name" /></div>
        <div><label htmlFor="lf-org">Organisasi/Perusahaan</label><input id="lf-org" name="organization" className="input mt-1" autoComplete="organization" /></div>
        <div><label htmlFor="lf-email">Email</label><input id="lf-email" name="email" type="email" className="input mt-1" autoComplete="email" /></div>
        <div><label htmlFor="lf-wa">Nomor WhatsApp *</label><input id="lf-wa" name="whatsapp" required inputMode="tel" className="input mt-1" autoComplete="tel" placeholder="08…" /></div>
      </div>
      {!compact && <div><label htmlFor="lf-subject">Subjek</label>
        <select id="lf-subject" name="subject" className="input mt-1" defaultValue={SUBJECTS.includes(defaultSubject) ? defaultSubject : 'Lainnya'}>
          {SUBJECTS.map(s => <option key={s}>{s}</option>)}
        </select></div>}
      {compact && <input type="hidden" name="subject" value={defaultSubject || 'Permintaan penawaran daftar minat'} />}
      <div><label htmlFor="lf-message">Pesan *</label><textarea id="lf-message" name="message" required rows={5} className="input mt-1" defaultValue={defaultSubject && !SUBJECTS.includes(defaultSubject) ? `Saya tertarik dengan ${defaultSubject}. Mohon info langkah berikutnya.` : ''} /></div>
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <button className="btn btn-primary" disabled={state === 'sending'}>{state === 'sending' ? 'Mengirim…' : 'Kirim Permintaan Konsultasi'}</button>
      {state === 'ok' && <p role="status" className="rounded-lg p-3" style={{ background: 'var(--brand-green-soft)' }}>{msg}</p>}
      {state === 'error' && <p role="alert" className="rounded-lg p-3" style={{ background: 'var(--brand-red-soft)' }}>{msg}</p>}
      <p className="text-xs" style={{ color: 'var(--muted)' }}>Data hanya dipakai untuk menindaklanjuti permintaan Anda.</p>
    </form>
  );
}

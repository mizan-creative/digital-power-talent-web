export interface LeadInput { name: string; organization?: string; email?: string; whatsapp: string; subject?: string; message: string; serviceSlugs?: string[]; website?: string }
export function validateLead(body: unknown): { ok: true; data: LeadInput } | { ok: false; error: string } {
  if (!body || typeof body !== 'object') return { ok: false, error: 'Data tidak valid.' };
  const b = body as Record<string, unknown>;
  const str = (k: string, max: number) => (typeof b[k] === 'string' ? (b[k] as string).trim().slice(0, max) : '');
  const data: LeadInput = { name: str('name', 120), organization: str('organization', 160), email: str('email', 160),
    whatsapp: str('whatsapp', 32), subject: str('subject', 160), message: str('message', 4000), website: str('website', 200),
    serviceSlugs: Array.isArray(b.serviceSlugs) ? b.serviceSlugs.filter((s): s is string => typeof s === 'string').slice(0, 20) : [] };
  if (data.website) return { ok: false, error: 'Permintaan ditolak.' }; // honeypot anti-spam
  if (data.name.length < 2) return { ok: false, error: 'Nama wajib diisi.' };
  if (!/^[+0-9][0-9\s-]{7,}$/.test(data.whatsapp)) return { ok: false, error: 'Nomor WhatsApp tidak valid.' };
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return { ok: false, error: 'Email tidak valid.' };
  if (data.message.length < 5) return { ok: false, error: 'Pesan wajib diisi.' };
  return { ok: true, data };
}

import { NextResponse } from 'next/server';
import { validateLead } from '@/lib/validation';
import { checkRateLimit, clientIp } from '@/lib/rate-limit';
import { prisma, hasDatabase } from '@/lib/prisma';
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const v = validateLead(body);
  if (!v.ok) return NextResponse.json({ error: v.error }, { status: 400 });
  const rl = await checkRateLimit('lead', clientIp(req));
  if (!rl.allowed) return NextResponse.json({ error: `Terlalu banyak percobaan. Coba lagi dalam ${rl.retryAfterSec} detik, atau hubungi WhatsApp kami.` }, { status: 429 });
  if (hasDatabase) {
    try {
      const lead = await prisma.lead.create({ data: { name: v.data.name, organization: v.data.organization || null,
        email: v.data.email || null, whatsapp: v.data.whatsapp, subject: v.data.subject || null, message: v.data.message } });
      if (v.data.serviceSlugs?.length) {
        const svcs = await prisma.service.findMany({ where: { slug: { in: v.data.serviceSlugs } }, select: { id: true } });
        await prisma.leadService.createMany({ data: svcs.map(s => ({ leadId: lead.id, serviceId: s.id })), skipDuplicates: true });
      }
      return NextResponse.json({ ok: true, stored: true, message: 'Terima kasih, permintaan Anda terkirim dan tersimpan. Tim kami akan menghubungi Anda.' });
    } catch { /* jatuh ke mode lokal */ }
  }
  // Mode lokal tanpa DB: diterima untuk pengujian UI, belum tersimpan permanen.
  console.info('[lead-lokal]', { name: v.data.name, subject: v.data.subject, services: v.data.serviceSlugs });
  return NextResponse.json({ ok: true, stored: false, message: 'Terima kasih, permintaan diterima (mode lokal: database belum terhubung, data belum tersimpan permanen). Untuk respons tercepat hubungi WhatsApp kami.' });
}

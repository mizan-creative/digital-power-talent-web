import { NextResponse } from 'next/server';
import { checkRateLimit, clientIp } from '@/lib/rate-limit';
import { prisma, hasDatabase } from '@/lib/prisma';
import { services, faqs, site } from '@/lib/seed-data';
import { formatRupiah, unitLabel } from '@/lib/format';
// Chatbot fondasi: menjawab HANYA dari pengetahuan seed/admin yang disetujui.
// Integrasi LLM menyusul setelah penyedia/model AI dipilih.
// dengan AI_PROVIDER_API_KEY; jangan mengarang harga/kebijakan.
export async function POST(req: Request) {
  const rl = await checkRateLimit('lead', `chatbot:${clientIp(req)}`);
  if (!rl.allowed) return NextResponse.json({ reply: 'Terlalu banyak pertanyaan. Silakan hubungi WhatsApp kami.' }, { status: 429 });
  const body = await req.json().catch(() => null) as { message?: string } | null;
  const q = (body?.message || '').toLowerCase().slice(0, 1000);
  if (!q) return NextResponse.json({ reply: 'Silakan tulis pertanyaan Anda.' });
  if (hasDatabase) {
    try {
      const s = await prisma.chatbotSetting.findUnique({ where: { id: 'main' } });
      if (s && !s.isEnabled) return NextResponse.json({ reply: s.fallbackMessage || `Chatbot sedang nonaktif. Hubungi WhatsApp ${site.phone} atau form kontak.` });
    } catch {}
  }
  const svc = services.find(s => q.includes(s.name.toLowerCase()) || s.name.toLowerCase().split(' ').some(w => w.length > 4 && q.includes(w)));
  if (svc && (q.includes('harga') || q.includes('biaya') || q.includes('paket') || q.includes(svc.name.toLowerCase())))
    return NextResponse.json({ reply: `${svc.name}: ${formatRupiah(svc.price)}${unitLabel(svc.priceUnit, svc.unitNote)}. Fitur: ${svc.features.join('; ')}. Detail di /produk-jasa/${svc.slug}` });
  const faq = faqs.find(f => f.question.toLowerCase().split(' ').filter(w => w.length > 4).some(w => q.includes(w)));
  if (faq) return NextResponse.json({ reply: faq.answer });
  if (q.includes('alamat') || q.includes('kantor')) return NextResponse.json({ reply: `Alamat kantor: ${site.address}. Jam: ${site.operatingHours}.` });
  if (q.includes('kontak') || q.includes('whatsapp') || q.includes('hubungi')) return NextResponse.json({ reply: `Hubungi kami di WhatsApp ${site.phone}, email ${site.email}, atau form /kontak.` });
  if (q.includes('layanan')) return NextResponse.json({ reply: 'Layanan utama kami: Digital Fundraising, Digital Marketing, dan Konsultasi & IT Solutions. Katalog 13 layanan ada di /produk-jasa.' });
  return NextResponse.json({ reply: `Saya belum yakin jawabannya. Silakan hubungi WhatsApp ${site.phone} atau isi form di /kontak agar tim kami membantu.` });
}

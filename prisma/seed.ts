import { PrismaClient } from '@prisma/client';
import { scryptSync, randomBytes } from 'crypto';
import { site, statistics, partnersRow1, partnersRow2, categories, services, faqs, team } from '../src/lib/seed-data';
import { slugify } from '../src/lib/format';
const prisma = new PrismaClient();
// Seed idempoten: upsert, tidak menggandakan, tidak menimpa perubahan admin
// (update kosong untuk data konten; hanya membuat yang belum ada).
async function main() {
  const catIds = new Map<string, string>();
  for (const [i, name] of categories.entries()) {
    const c = await prisma.serviceCategory.upsert({ where: { slug: slugify(name) }, update: {}, create: { name, slug: slugify(name), sortOrder: i } });
    catIds.set(name, c.id);
  }
  for (const [i, s] of services.entries()) {
    const svc = await prisma.service.upsert({ where: { slug: s.slug }, update: {},
      create: { categoryId: catIds.get(s.category)!, name: s.name, slug: s.slug, summary: s.summary, price: s.price, priceUnit: s.priceUnit, sortOrder: i } });
    const existing = await prisma.serviceFeature.count({ where: { serviceId: svc.id } });
    if (!existing) await prisma.serviceFeature.createMany({ data: s.features.map((label, j) => ({ serviceId: svc.id, label, sortOrder: j })) });
  }
  for (const [row, names] of [[1, partnersRow1], [2, partnersRow2]] as const)
    for (const [i, name] of names.entries())
      await prisma.partner.upsert({ where: { name }, update: {}, create: { name, marqueeRow: row, sortOrder: i, permissionNote: 'Nama/logo dikonfirmasi boleh ditampilkan ulang (PRD 31 Des 2026).' } });
  for (const [i, s] of statistics.entries())
    await prisma.statistic.upsert({ where: { label: s.label }, update: {}, create: { label: s.label, value: s.value, sortOrder: i, isVerified: true } });
  for (const [i, f] of faqs.entries())
    await prisma.faq.upsert({ where: { question: f.question }, update: {}, create: { ...f, sortOrder: i } });
  for (const [i, t] of team.entries()) {
    const exists = await prisma.teamMember.findFirst({ where: { name: t.name } });
    if (!exists) await prisma.teamMember.create({ data: { ...t, sortOrder: i } });
  }
  await prisma.siteSetting.upsert({ where: { id: 'main' }, update: {}, create: { id: 'main', companyName: site.companyName,
    tagline: site.tagline, email: site.email, phone: site.phone, whatsapp: site.whatsapp, address: site.address,
    operatingHours: site.operatingHours, instagramUrl: site.instagramUrl, mapsUrl: site.mapsUrl,
    vision: site.vision, missions: site.missions, values: site.values } });
  await prisma.heroSetting.upsert({ where: { id: 'main' }, update: {}, create: { id: 'main',
    title: 'Menggerakkan kebaikan, dengan cara digital.', ctaLabel: 'Konsultasi Gratis via WhatsApp' } });
  await prisma.appearanceSetting.upsert({ where: { id: 'main' }, update: {}, create: { id: 'main',
    primaryColor: '#0a8a3c', accentColor: '#c1272d', backgroundColor: '#ffffff', defaultTheme: 'light' } });
  await prisma.chatbotSetting.upsert({ where: { id: 'main' }, update: {}, create: { id: 'main', isEnabled: true,
    greeting: 'Halo, tanyakan layanan, harga, atau cara memulai.',
    fallbackMessage: `Silakan hubungi WhatsApp ${site.phone} atau form kontak.` } });
  const envInt = (n: string, d: number) => { const v = Number(process.env[n]); return Number.isFinite(v) && v > 0 ? v : d; };
  await prisma.securitySetting.upsert({ where: { id: 'main' }, update: {}, create: { id: 'main',
    rateLimitEnabled: process.env.RATE_LIMIT_ENABLED !== 'false',
    loginMaxAttempts: envInt('RATE_LIMIT_LOGIN_MAX_ATTEMPTS', 5), loginWindowSeconds: envInt('RATE_LIMIT_LOGIN_WINDOW_SECONDS', 900),
    loginBlockSeconds: envInt('RATE_LIMIT_LOGIN_BLOCK_SECONDS', 900), leadMaxAttempts: envInt('RATE_LIMIT_LEAD_MAX_ATTEMPTS', 5),
    leadWindowSeconds: envInt('RATE_LIMIT_LEAD_WINDOW_SECONDS', 3600), leadBlockSeconds: envInt('RATE_LIMIT_LEAD_BLOCK_SECONDS', 3600) } });
  const email = process.env.ADMIN_EMAIL;
  if (email) {
    let hash = process.env.ADMIN_PASSWORD_HASH || '';
    if (!hash && process.env.ADMIN_PASSWORD) {
      const salt = randomBytes(16).toString('hex');
      hash = `${salt}:${scryptSync(process.env.ADMIN_PASSWORD, salt, 64).toString('hex')}`;
    }
    if (hash) await prisma.user.upsert({ where: { email }, update: {}, create: { name: 'Admin DPT', email, passwordHash: hash, role: 'ADMIN' } });
    else console.warn('ADMIN_EMAIL terisi tetapi ADMIN_PASSWORD_HASH/ADMIN_PASSWORD kosong — admin tidak dibuat.');
  }
  console.log('Seed selesai: kategori, 13 layanan, 50 mitra, statistik, FAQ, tim, pengaturan.');
}
main().finally(() => prisma.$disconnect());

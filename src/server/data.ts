import { prisma, hasDatabase } from '@/lib/prisma';
import { site, statistics, partnersRow1, partnersRow2, categories, services as seedServices, faqs as seedFaqs, team as seedTeam } from '@/lib/seed-data';
import { slugify } from '@/lib/format';

// Data publik: dari PostgreSQL bila DATABASE_URL tersedia & terjangkau,
// selain itu seed lokal (docs/data-web-lama.md) agar versi lokal tetap jalan
// sebelum Docker/Postgres dinyalakan. Admin mengubah DB; seed tidak menimpa.
async function tryDb<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  if (!hasDatabase) return fallback;
  try { return await fn(); } catch { return fallback; }
}
export async function getSite() {
  return tryDb(async () => {
    const s = await prisma.siteSetting.findUnique({ where: { id: 'main' } });
    if (!s) return site;
    return { ...site, companyName: s.companyName, tagline: s.tagline ?? site.tagline, email: s.email ?? site.email,
      phone: s.phone ?? site.phone, whatsapp: s.whatsapp ?? site.whatsapp, address: s.address ?? site.address,
      operatingHours: s.operatingHours ?? site.operatingHours, instagramUrl: s.instagramUrl ?? site.instagramUrl,
      mapsUrl: s.mapsUrl ?? site.mapsUrl, vision: s.vision ?? site.vision,
      missions: s.missions.length ? s.missions : site.missions, values: s.values.length ? s.values : site.values };
  }, site);
}
export async function getStatistics() {
  return tryDb(async () => {
    const rows = await prisma.statistic.findMany({ where: { isActive: true }, orderBy: { sortOrder: 'asc' } });
    return rows.length ? rows.map(r => ({ label: r.label, value: r.value })) : statistics;
  }, statistics);
}
export async function getPartners() {
  const fallback = { row1: partnersRow1, row2: partnersRow2 };
  return tryDb(async () => {
    const rows = await prisma.partner.findMany({ where: { isActive: true }, orderBy: [{ marqueeRow: 'asc' }, { sortOrder: 'asc' }] });
    if (!rows.length) return fallback;
    return { row1: rows.filter(r => r.marqueeRow === 1).map(r => r.name), row2: rows.filter(r => r.marqueeRow === 2).map(r => r.name) };
  }, fallback);
}
export interface PublicService { category: string; name: string; slug: string; summary: string; description?: string | null; price: number | null; priceUnit: string; unitNote?: string; features: string[] }
export async function getServices(): Promise<PublicService[]> {
  return tryDb(async () => {
    const rows = await prisma.service.findMany({ where: { isActive: true }, include: { category: true, features: { orderBy: { sortOrder: 'asc' } } }, orderBy: [{ category: { sortOrder: 'asc' } }, { sortOrder: 'asc' }] });
    if (!rows.length) return seedServices;
    return rows.map(r => ({ category: r.category.name, name: r.name, slug: r.slug, summary: r.summary, description: r.description, price: r.price, priceUnit: r.priceUnit, features: r.features.map(f => f.label) }));
  }, seedServices);
}
export async function getCategories(): Promise<string[]> {
  return tryDb(async () => {
    const rows = await prisma.serviceCategory.findMany({ where: { isActive: true }, orderBy: { sortOrder: 'asc' } });
    return rows.length ? rows.map(r => r.name) : categories;
  }, categories);
}
export async function getFaqs() {
  return tryDb(async () => {
    const rows = await prisma.faq.findMany({ where: { isActive: true }, orderBy: { sortOrder: 'asc' } });
    return rows.length ? rows.map(r => ({ question: r.question, answer: r.answer })) : seedFaqs;
  }, seedFaqs);
}
export async function getTeam() {
  return tryDb(async () => {
    const rows = await prisma.teamMember.findMany({ where: { isActive: true }, orderBy: { sortOrder: 'asc' } });
    return rows.length ? rows.map(r => ({ name: r.name, position: r.position })) : seedTeam;
  }, seedTeam);
}
export async function getArticles() {
  return tryDb(async () => prisma.article.findMany({ where: { status: 'PUBLISHED' }, orderBy: { publishedAt: 'desc' } }), []);
}
export { slugify };

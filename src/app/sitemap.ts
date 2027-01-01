import type { MetadataRoute } from 'next';
import { getServices } from '@/server/data';
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const paths = ['', '/tentang', '/layanan', '/produk-jasa', '/blog', '/faq', '/kontak', '/daftar-minat', '/syarat-ketentuan', '/disclaimer', '/privasi'];
  const services = await getServices();
  return [...paths, ...services.map(s => `/produk-jasa/${s.slug}`)].map(p => ({ url: base + p, lastModified: new Date() }));
}

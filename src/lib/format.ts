export function formatRupiah(n: number | null | undefined): string {
  if (n == null) return 'Hubungi kami';
  return 'Rp' + n.toLocaleString('id-ID');
}
export function unitLabel(unit: string, note?: string): string {
  if (unit === 'PER_BULAN') return '/bulan';
  if (unit === 'PER_PROYEK') return note ? `/${note}` : '/proyek';
  if (unit === 'SEKALI_BAYAR') return ' sekali bayar';
  return '';
}
export const slugify = (s: string) => s.toLowerCase().replace(/&/g, 'dan').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const waLink = (text: string) =>
  `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '6285385077350'}?text=${encodeURIComponent(text)}`;

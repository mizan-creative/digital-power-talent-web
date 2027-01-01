import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/auth';
export default async function Page() {
  const session = await getAdminSession();
  if (!session) redirect('/admin/login');
  return (<>
    <Link href="/admin" className="font-semibold underline">← Dashboard</Link>
    <h1 className="mt-4 text-[42px] font-semibold">Pengaturan Tampilan</h1>
    <p className="card mt-6 max-w-3xl p-7" style={{ color: 'var(--muted)' }}>Logo/favicon, hero, CTA, warna tema, terang/gelap, header/footer, menu, urutan & tampil/sembunyi section — disimpan di AppearanceSetting/HeroSetting, bukan hardcode. Form editor: langkah berikutnya.</p>
  </>);
}

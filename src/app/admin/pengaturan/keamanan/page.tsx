import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/auth';
export default async function Page() {
  const session = await getAdminSession();
  if (!session) redirect('/admin/login');
  return (<>
    <Link href="/admin" className="font-semibold underline">← Dashboard</Link>
    <h1 className="mt-4 text-[42px] font-semibold">Keamanan & Rate Limiter</h1>
    <p className="card mt-6 max-w-3xl p-7" style={{ color: 'var(--muted)' }}>Nilai aktif di SecuritySetting (awal dari env), penghitung di RateLimitBucket. Ubah lewat database/admin tanpa deploy ulang.</p>
  </>);
}

import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/auth';
export default async function Page() {
  const session = await getAdminSession();
  if (!session) redirect('/admin/login');
  return (<>
    <Link href="/admin" className="font-semibold underline">← Dashboard</Link>
    <h1 className="mt-4 text-[42px] font-semibold">Chatbot AI</h1>
    <p className="card mt-6 max-w-3xl p-7" style={{ color: 'var(--muted)' }}>Penyedia/model AI belum dipilih. Saat ini menjawab dari pengetahuan seed/admin + fallback WhatsApp.</p>
  </>);
}

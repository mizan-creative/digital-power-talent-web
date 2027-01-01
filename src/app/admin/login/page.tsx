'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
export default function AdminLogin() {
  const [error, setError] = useState('');
  const router = useRouter();
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const r = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: fd.get('email'), password: fd.get('password') }) });
    if (r.ok) { router.push('/admin'); router.refresh(); }
    else { const d = await r.json().catch(() => ({})); setError(d.error || 'Login gagal.'); }
  };
  return (
    <div className="mx-auto max-w-md">
      <h1 className="text-[42px] font-semibold">Login Admin</h1>
      <p className="mt-2" style={{ color: 'var(--muted)' }}>Akses internal PT. Digital Power Talent.</p>
      <form onSubmit={submit} className="card mt-8 grid gap-4 p-7">
        <div><label htmlFor="email">Email</label><input id="email" name="email" type="email" required className="input mt-1" autoComplete="username" /></div>
        <div><label htmlFor="password">Kata Sandi</label><input id="password" name="password" type="password" required className="input mt-1" autoComplete="current-password" /></div>
        {error && <p role="alert" className="rounded-lg p-3" style={{ background: 'var(--brand-red-soft)' }}>{error}</p>}
        <button className="btn btn-primary">Masuk</button>
      </form>
    </div>
  );
}

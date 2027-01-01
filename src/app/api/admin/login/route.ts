import { NextResponse } from 'next/server';
import { verifyPassword, createSession, clearSession } from '@/lib/auth';
import { checkRateLimit, clientIp } from '@/lib/rate-limit';
import { prisma, hasDatabase } from '@/lib/prisma';
export async function POST(req: Request) {
  const body = await req.json().catch(() => null) as { email?: string; password?: string } | null;
  const email = (body?.email || '').trim().toLowerCase().slice(0, 160);
  const password = body?.password || '';
  const rl = await checkRateLimit('login', `${clientIp(req)}:${email}`);
  if (!rl.allowed) return NextResponse.json({ error: `Terlalu banyak percobaan login. Coba lagi dalam ${rl.retryAfterSec} detik.` }, { status: 429 });
  let ok = false;
  if (hasDatabase) {
    try {
      const user = await prisma.user.findUnique({ where: { email } });
      ok = Boolean(user && user.role === 'ADMIN' && verifyPassword(password, user.passwordHash));
    } catch {}
  }
  if (!ok && process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD_HASH)
    ok = email === process.env.ADMIN_EMAIL.toLowerCase() && verifyPassword(password, process.env.ADMIN_PASSWORD_HASH);
  if (!ok) return NextResponse.json({ error: 'Email atau kata sandi salah.' }, { status: 401 }); // generik, tidak membocorkan akun
  await createSession(email);
  return NextResponse.json({ ok: true });
}
export async function DELETE() { await clearSession(); return NextResponse.json({ ok: true }); }

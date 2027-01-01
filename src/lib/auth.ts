import { createHmac, scryptSync, timingSafeEqual } from 'crypto';
import { cookies } from 'next/headers';
// Sesi admin: cookie HttpOnly bertanda tangan HMAC (AUTH_SECRET).
// Password admin disimpan ter-hash scrypt: format saltHex:hashHex di ADMIN_PASSWORD_HASH
// atau kolom User.passwordHash. Buat hash: node -e "const c=require('crypto');const s=c.randomBytes(16).toString('hex');console.log(s+':'+c.scryptSync(process.argv[1],s,64).toString('hex'))" 'password-anda'
export function verifyPassword(password: string, stored: string): boolean {
  const [salt, hash] = stored.split(':');
  if (!salt || !hash) return false;
  const calc = scryptSync(password, salt, 64);
  const expected = Buffer.from(hash, 'hex');
  return calc.length === expected.length && timingSafeEqual(calc, expected);
}
function sign(payload: string): string {
  const secret = process.env.AUTH_SECRET || 'dev-only-change-me';
  return createHmac('sha256', secret).update(payload).digest('hex');
}
export async function createSession(email: string) {
  const payload = Buffer.from(JSON.stringify({ email, role: 'ADMIN', exp: Date.now() + 1000 * 60 * 60 * 12 })).toString('base64url');
  const jar = await cookies();
  jar.set('dpt_admin', `${payload}.${sign(payload)}`, { httpOnly: true, sameSite: 'lax', path: '/', secure: process.env.NODE_ENV === 'production', maxAge: 60 * 60 * 12 });
}
export async function clearSession() { (await cookies()).delete('dpt_admin'); }
export async function getAdminSession(): Promise<{ email: string; role: string } | null> {
  const raw = (await cookies()).get('dpt_admin')?.value;
  if (!raw) return null;
  const [payload, sig] = raw.split('.');
  if (!payload || !sig || sign(payload) !== sig) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString());
    if (!data.exp || data.exp < Date.now() || data.role !== 'ADMIN') return null;
    return { email: data.email, role: data.role };
  } catch { return null; }
}

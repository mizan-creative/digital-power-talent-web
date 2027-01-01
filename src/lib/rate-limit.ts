import { createHash } from 'crypto';
import { prisma, hasDatabase } from '@/lib/prisma';
// Rate limiter login & lead: batas TIDAK hardcode — nilai awal dari env,
// pengaturan aktif dari tabel SecuritySetting (dapat diubah admin).
// Penghitung di RateLimitBucket (kunci ter-hash). Tanpa DB: fallback memori lokal.
interface Limits { enabled: boolean; max: number; windowSec: number; blockSec: number }
function envInt(name: string, fallback: number): number {
  const v = Number(process.env[name]); return Number.isFinite(v) && v > 0 ? v : fallback;
}
async function limitsFor(action: 'login' | 'lead'): Promise<Limits> {
  const env: Limits = action === 'login'
    ? { enabled: process.env.RATE_LIMIT_ENABLED !== 'false', max: envInt('RATE_LIMIT_LOGIN_MAX_ATTEMPTS', 5), windowSec: envInt('RATE_LIMIT_LOGIN_WINDOW_SECONDS', 900), blockSec: envInt('RATE_LIMIT_LOGIN_BLOCK_SECONDS', 900) }
    : { enabled: process.env.RATE_LIMIT_ENABLED !== 'false', max: envInt('RATE_LIMIT_LEAD_MAX_ATTEMPTS', 5), windowSec: envInt('RATE_LIMIT_LEAD_WINDOW_SECONDS', 3600), blockSec: envInt('RATE_LIMIT_LEAD_BLOCK_SECONDS', 3600) };
  if (!hasDatabase) return env;
  try {
    const s = await prisma.securitySetting.findUnique({ where: { id: 'main' } });
    if (!s) return env;
    return action === 'login'
      ? { enabled: s.rateLimitEnabled, max: s.loginMaxAttempts, windowSec: s.loginWindowSeconds, blockSec: s.loginBlockSeconds }
      : { enabled: s.rateLimitEnabled, max: s.leadMaxAttempts, windowSec: s.leadWindowSeconds, blockSec: s.leadBlockSeconds };
  } catch { return env; }
}
const mem = new Map<string, { attempts: number; windowStart: number; blockedUntil: number }>();
export async function checkRateLimit(action: 'login' | 'lead', identity: string): Promise<{ allowed: boolean; retryAfterSec?: number }> {
  const lim = await limitsFor(action);
  if (!lim.enabled) return { allowed: true };
  const keyHash = createHash('sha256').update(`${action}:${identity}`).digest('hex');
  const now = new Date();
  if (hasDatabase) {
    try {
      const bucket = await prisma.rateLimitBucket.findUnique({ where: { keyHash_action: { keyHash, action } } });
      if (bucket?.blockedUntil && bucket.blockedUntil > now) return { allowed: false, retryAfterSec: Math.ceil((bucket.blockedUntil.getTime() - now.getTime()) / 1000) };
      const windowStart = bucket && now.getTime() - bucket.windowStart.getTime() < lim.windowSec * 1000 ? bucket.windowStart : now;
      const attempts = (windowStart === bucket?.windowStart ? bucket.attempts : 0) + 1;
      const blockedUntil = attempts > lim.max ? new Date(now.getTime() + lim.blockSec * 1000) : null;
      await prisma.rateLimitBucket.upsert({ where: { keyHash_action: { keyHash, action } },
        create: { keyHash, action, windowStart, attempts, blockedUntil },
        update: { windowStart, attempts, blockedUntil } });
      return blockedUntil ? { allowed: false, retryAfterSec: lim.blockSec } : { allowed: true };
    } catch { /* jatuh ke memori */ }
  }
  const cur = mem.get(keyHash);
  if (cur && cur.blockedUntil > Date.now()) return { allowed: false, retryAfterSec: Math.ceil((cur.blockedUntil - Date.now()) / 1000) };
  const fresh = !cur || Date.now() - cur.windowStart >= lim.windowSec * 1000;
  const next = { attempts: (fresh ? 0 : cur.attempts) + 1, windowStart: fresh ? Date.now() : cur.windowStart, blockedUntil: 0 };
  if (next.attempts > lim.max) next.blockedUntil = Date.now() + lim.blockSec * 1000;
  mem.set(keyHash, next);
  return next.blockedUntil ? { allowed: false, retryAfterSec: lim.blockSec } : { allowed: true };
}
export function clientIp(req: Request): string {
  return req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
}

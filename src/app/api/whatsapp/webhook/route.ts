import { NextResponse } from 'next/server';
// Fondasi webhook WhatsApp; konfigurasi sesi menyusul.
// Fondasi webhook saja; tidak mengirim pesan apa pun (anti-spam).
export async function POST() {
  if (!process.env.WAHA_BASE_URL) return NextResponse.json({ error: 'Layanan WhatsApp belum tersedia.' }, { status: 501 });
  return NextResponse.json({ ok: true });
}

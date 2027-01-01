import { NextResponse } from 'next/server';
// Fondasi webhook payment; gateway menyusul.
// belum dikonfirmasi. Fondasi: tolak bila token belum dikonfigurasi; verifikasi
// token + idempoten via providerRef sebelum mengubah status Payment.
export async function POST(req: Request) {
  const expected = process.env.PAYMENT_GATEWAY_WEBHOOK_TOKEN;
  if (!expected) return NextResponse.json({ error: 'Pembayaran online belum tersedia.' }, { status: 501 });
  if (req.headers.get('x-webhook-token') !== expected) return NextResponse.json({ error: 'Token tidak valid.' }, { status: 401 });
  return NextResponse.json({ ok: true, note: 'Webhook diterima.' });
}

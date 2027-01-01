# PT. Digital Power Talent — Company Profile (Redesign)

Proyek redesign website company profile **PT. Digital Power Talent** (digital
fundraising, digital marketing, konsultasi & IT solutions untuk lembaga sosial,
yayasan, dan bisnis) oleh **Mizan Creative**. Identitas visual mengikuti brand
perusahaan: hijau–merah–putih, logo tD, minimalist corporate — dengan sentuhan
immersive: gerbang masuk, hero bab-bab mengikuti scroll, logo tD partikel hidup
(canvas 2D, bereaksi ke kursor/jari), layanan bernomor, kartu sorotan, ledger
statistik count-up, marquee klien & mitra, dan footer reveal.

> Status: hasil pengerjaan untuk ditinjau. Konten (layanan, harga, statistik,
> nama klien & mitra, kontak) berasal dari website publik perusahaan dan perlu
> dikonfirmasi ulang perusahaan sebelum dipakai produksi. Ini bukan website
> resmi perusahaan.

## Teknologi

- Next.js 15 (App Router) + React 19 + TypeScript strict
- Tailwind CSS v4, token warna brand + skala golden ratio 1,618, Poppins/Inter
- PostgreSQL + Prisma (skema, seed idempoten); tanpa database, halaman publik
  berjalan dari seed lokal
- Admin `/admin` (login cookie HttpOnly + password scrypt + rate limiter),
  API lead tervalidasi + honeypot, fondasi chatbot & webhook
- Mode terang/gelap, `prefers-reduced-motion` dihormati, mobile-first

## Menjalankan lokal

```bash
npm install
cp .env.example .env   # isi AUTH_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD_HASH
npm run dev            # http://localhost:3000
```

Dengan database lokal (Docker):

```bash
docker compose up -d
npx prisma migrate dev --name init
npx prisma db seed
npm run dev
```

Verifikasi: `npm run typecheck`, `npm run lint`, `npm run build`.

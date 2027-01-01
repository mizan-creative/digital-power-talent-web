// Data awal dari docs/data-web-lama.md (inventaris web lama 31 Des 2026).
// Status menurut PRD/agent.md: 50 nama mitra, statistik, 13 layanan+harga,
// email/WhatsApp, alamat kantor, Instagram sudah dikonfirmasi.
// Data publik perusahaan; konfirmasi ulang sebelum produksi.
export const site = {
  companyName: 'PT. Digital Power Talent',
  tagline: 'Digital Fundraising, Marketing & IT Solutions',
  email: 'admin@digitalpowertalent.com',
  phone: '085385077350',
  whatsapp: '6285385077350',
  address: 'Office Way Kopi, Greenwood Residence, Jl. Raya Kalisuren, Kalisuren, Kec. Tajur Halang, Kabupaten Bogor, Jawa Barat 16320',
  mapsUrl: 'https://maps.app.goo.gl/BbuGFA8SeDZp46A99',
  operatingHours: 'Senin–Jumat, 09.00–17.00 WIB',
  instagramUrl: 'https://www.instagram.com/digitalpowertalent/',
  vision: 'Menjadi ekosistem profesional, tepercaya, dan berintegritas untuk kebaikan melalui fundraising yang manusiawi, berhati nurani, dan berkelanjutan.',
  missions: [
    'Membangun ekosistem fundraising digital',
    'Marketing kreatif berbasis data',
    'Solusi IT inovatif dan aman',
    'Mengembangkan talenta digital profesional berintegritas',
    'Membangun kemitraan strategis berdampak sosial',
  ],
  values: ['Amanah', 'Integritas', 'Perjuangan', 'Profesionalitas'],
};
export const statistics = [
  { label: 'Klien & Mitra', value: '50+' },
  { label: 'Proyek Selesai', value: '120+' },
  { label: 'Tim Profesional', value: '15' },
  { label: 'Tahun Pengalaman', value: '5' },
];
export const partnersRow1 = ['Yayasan Solidaritas Muda Indonesia','Yayasan Wahana Muda Indonesia','Pesantren Nurul Tarbiatil Falah Bogor','Yayasan Mukhtarul Adalah Bogor','Way Kopi','Yayasan Sayap Ibu','YKAPI','Yayasan Pita Kuning','Visi Maha Karya','YCAB Foundation','Yayasan Pulih','Jurnal Perempuan','Panti Asuhan Muslimin','YPAC Jakarta','YOAI Foundation','Yayasan Emmanuel','Yayasan Kanker Indonesia','Yayasan Jantung Indonesia','Suitmedia','Whello','Arfadia','Logique Digital','Tonjoo Studio','Antikode','Definite'];
export const partnersRow2 = ['Bounche','Glovory','Onero Solutions','Doxadigital','Sagara Technology','Crocodic','GITS Indonesia','Eannovate','Dihardja Software','Nusanet','Radya Labs','4VisionMedia','Agate Studio','Kummara','Biteship','KiriminAja','Krealogi','Olsera','eCampuz','Sevima','Jagoan Hosting','Qwords','DomaiNesia','IDwebhost','WIR Group'];
export type PriceUnit = 'PER_BULAN'|'PER_PROYEK'|'SEKALI_BAYAR'|'HUBUNGI_KAMI';
export interface SeedService { category:string; name:string; slug:string; summary:string; price:number; priceUnit:PriceUnit; unitNote?:string; features:string[] }
export const categories = ['Customer Support','Digital Fundraising','Digital Marketing','Finance','System & IT','Operations'];
export const services: SeedService[] = [
 {category:'Customer Support',name:'Customer Service Basic',slug:'customer-service-basic',summary:'Dukungan pelanggan dasar untuk organisasi yang mulai menata layanan.',price:2000000,priceUnit:'PER_BULAN',features:['Response time 24 jam','Dukungan email','Laporan bulanan']},
 {category:'Customer Support',name:'Customer Service Pro',slug:'customer-service-pro',summary:'Dukungan pelanggan multi-channel dengan respons lebih cepat.',price:3000000,priceUnit:'PER_BULAN',features:['Response time cepat','Multi-channel','Laporan mingguan']},
 {category:'Customer Support',name:'Customer Service Premium',slug:'customer-service-premium',summary:'Dukungan prioritas 24/7 dengan dedicated agent.',price:4000000,priceUnit:'PER_BULAN',features:['Dukungan 24/7','Dedicated agent','SLA prioritas','Analisis kepuasan']},
 {category:'Digital Fundraising',name:'Setup Digital Fundraising Platform',slug:'setup-digital-fundraising-platform',summary:'Fondasi platform fundraising digital: landing page, pembayaran, dashboard.',price:5000000,priceUnit:'PER_PROYEK',unitNote:'proyek skala kecil',features:['Landing page khusus','Integrasi Midtrans','Dashboard admin','Training admin']},
 {category:'Digital Marketing',name:'Social Media Management',slug:'social-media-management',summary:'Pengelolaan konten media sosial bulanan yang terukur.',price:3500000,priceUnit:'PER_BULAN',features:['15 feed & story/bulan','Copywriting & design','Laporan bulanan','Setup ads management']},
 {category:'Digital Marketing',name:'Marketer Pro',slug:'marketer-pro',summary:'Paket marketer dengan potensi hasil lebih besar. Angka adalah potensi, bukan jaminan hasil.',price:2500000,priceUnit:'PER_BULAN',features:['Potensi donasi Rp20–40 juta','Jangkauan 2,3–4 ribu','Interaksi 1–2 ribu','Potensi closing 50–300','Laporan real-time','Data donatur']},
 {category:'Digital Marketing',name:'Marketer Basic',slug:'marketer-basic',summary:'Paket marketer awal. Angka adalah potensi, bukan jaminan hasil.',price:2000000,priceUnit:'PER_BULAN',features:['Potensi dana Rp4–8 juta','Jangkauan 3,3–7 ribu','Interaksi 1,5–2,6 ribu','Potensi closing 30–80','Laporan real-time','Data donatur']},
 {category:'Digital Marketing',name:'Marketer Premium',slug:'marketer-premium',summary:'Strategi kampanye khusus dengan dedicated manager.',price:3000000,priceUnit:'PER_BULAN',features:['Laporan ekstensif','Jangkauan ekstra luas','Dedicated manager','Strategi kampanye khusus']},
 {category:'Finance',name:'Finance Management',slug:'finance-management',summary:'Pembukuan dan laporan keuangan berkala untuk organisasi.',price:7000000,priceUnit:'PER_BULAN',features:['Pembukuan','Laporan bulanan','Analisis arus kas','Konsultasi pajak']},
 {category:'System & IT',name:'Konsultasi IT & Keamanan Data',slug:'konsultasi-it-keamanan-data',summary:'Audit dan penguatan keamanan sistem serta data.',price:4000000,priceUnit:'PER_PROYEK',features:['Laporan audit IT','Security hardening','Strategi backup','2 sesi konsultasi']},
 {category:'System & IT',name:'Marketing System',slug:'marketing-system',summary:'Sistem otomasi pemasaran terintegrasi CRM.',price:20000000,priceUnit:'PER_PROYEK',features:['Marketing automation','Integrasi CRM','Laporan real-time','Training sistem']},
 {category:'System & IT',name:'AI Growth System',slug:'ai-growth-system',summary:'Analitik prediktif dan otomatisasi AI untuk pertumbuhan.',price:3500000,priceUnit:'PER_PROYEK',features:['Analitik prediktif','Otomatisasi AI','Skalabilitas','Integrasi API']},
 {category:'Operations',name:'Operational Support',slug:'operational-support',summary:'Dukungan administratif dan optimasi proses operasional.',price:15000000,priceUnit:'PER_BULAN',features:['Manajemen administratif','Optimasi proses','Laporan operasional','Audit efisiensi']},
];
export const mainServices = [
 { slug:'digital-fundraising', name:'Digital Fundraising', summary:'Strategi dan sistem penggalangan dana digital yang terukur untuk yayasan dan organisasi sosial.', points:['Konsultasi strategi fundraising digital berbasis data','Landing page donasi dengan optimasi konversi','Kampanye iklan media sosial dan Google Ads','Integrasi payment gateway: QRIS, transfer bank, e-wallet','Laporan dan analitik fundraising real-time'] },
 { slug:'digital-marketing', name:'Digital Marketing', summary:'Pemasaran digital kreatif berbasis data untuk organisasi dan bisnis.', points:['Social media management dan pembuatan konten','Branding dan identitas visual','Campaign management Meta Ads, Google Ads, dan TikTok Ads','Copywriting, desain, dan video pendek','Analitik dan laporan kampanye'] },
 { slug:'konsultasi-it-solutions', name:'Konsultasi & IT Solutions', summary:'Konsultasi dan solusi IT yang aman untuk menopang operasional.', points:['Konsultasi keamanan informasi dan keamanan siber','Identitas digital: domain, email, sertifikat SSL','Pengolahan data dan business intelligence','IT support dan pengelolaan infrastruktur','Pengembangan website dan aplikasi web'] },
];
export const faqs = [
 { question:'Bagaimana cara memulai layanan digital fundraising?', answer:'Mulai dari konsultasi awal gratis melalui WhatsApp atau form. Kami menilai kebutuhan dan potensi organisasi, lalu menyusun strategi yang terukur.' },
 { question:'Apakah ada paket untuk startup atau organisasi kecil?', answer:'Tersedia paket yang fleksibel mengikuti kebutuhan serta anggaran. Sampaikan kebutuhan Anda saat konsultasi agar paket yang disarankan sesuai.' },
 { question:'Bagaimana proses konsultasi IT dan keamanan data?', answer:'Dimulai dari assessment, identifikasi kerentanan, rekomendasi perbaikan, lalu implementasi standar industri. Kerahasiaan data dijaga, termasuk melalui NDA bila diperlukan.' },
 { question:'Berapa lama durasi pengerjaan?', answer:'Landing page sederhana umumnya 1–2 minggu, kampanye marketing berjalan bulanan, dan proyek IT khusus sekitar 1–3 bulan, mengikuti ruang lingkup yang disepakati.' },
 { question:'Wilayah mana saja yang dilayani?', answer:'Layanan diberikan secara remote untuk Indonesia dan internasional.' },
 { question:'Bagaimana sistem pembayarannya?', answer:'Tersedia model paket bulanan, berbasis proyek, atau milestone untuk proyek besar.' },
 { question:'Seperti apa laporan yang diterima?', answer:'Laporan berkala dan terukur: KPI mingguan/bulanan, dashboard fundraising real-time, serta transparansi progres pekerjaan IT.' },
];
export const team = [{ name:'Sugianto, S.M', position:'Direktur Operasional' }];

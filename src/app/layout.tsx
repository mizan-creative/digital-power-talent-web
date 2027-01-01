import type { Metadata } from 'next';
import { Poppins, Inter } from 'next/font/google';
import './globals.css';
import { Header, Footer } from '@/components/Chrome';
import CartProvider from '@/components/CartProvider';
import { LoadingGate, CursorRibbon, Chatbot } from '@/components/Effects';
import { getSite } from '@/server/data';

const poppins = Poppins({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-poppins' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
export const metadata: Metadata = {
  title: { default: 'PT. Digital Power Talent — Digital Fundraising, Marketing & IT Solutions', template: '%s | PT. Digital Power Talent' },
  description: 'Mitra transformasi digital untuk yayasan, organisasi sosial, lembaga, dan bisnis: digital fundraising, digital marketing, serta konsultasi & solusi IT.',
  openGraph: { title: 'PT. Digital Power Talent', description: 'Digital Fundraising, Marketing & IT Solutions', type: 'website', locale: 'id_ID' },
};
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const site = await getSite();
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={`${poppins.variable} ${inter.variable}`}>
        <CartProvider>
          <LoadingGate />
          <CursorRibbon />
          <div className="relative z-10 flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer site={site} />
          </div>
          <Chatbot />
        </CartProvider>
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import { Cairo, Plus_Jakarta_Sans, Playfair_Display } from 'next/font/google';
import './globals.css';
import { StoreProvider } from '@/context/StoreContext';
import { AnnouncementBar } from '@/components/AnnouncementBar';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { QuickViewModal } from '@/components/QuickViewModal';
import { CartDrawer } from '@/components/CartDrawer';
import { CheckoutModal } from '@/components/CheckoutModal';
import { ToastContainer } from '@/components/ToastContainer';

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-cairo',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://hasnaa-store.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'حسناء | HASNAA — أناقة مختارة',
    template: '%s | حسناء HASNAA',
  },
  description:
    'اكتشفي تشكيلة حسناء المختارة بعناية من الأزياء الكاجوال الراقية، الحقائب الجلدية، والإكسسوارات المطلية ذهب عيار 18 في مصر.',
  keywords: [
    'حسناء',
    'HASNAA',
    'ملابس حريمي',
    'أزياء نسائية مصر',
    'حقائب جلدية',
    'إكسسوارات مطلية ذهب',
    'women fashion Egypt',
  ],
  openGraph: {
    type: 'website',
    locale: 'ar_EG',
    alternateLocale: ['en_US'],
    siteName: 'حسناء | HASNAA',
    title: 'حسناء | HASNAA — أناقة مختارة',
    description:
      'تشكيلة حسناء المختارة من الأزياء الكاجوال الراقية، الحقائب الجلدية، والإكسسوارات العصرية.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'HASNAA | حسناء — Curated Elegance',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'حسناء | HASNAA — أناقة مختارة',
    description: 'تشكيلة حسناء المختارة من الأزياء الكاجوال الراقية والحقائب والإكسسوارات.',
  },
};

const themeInitScript = `
(function () {
  try {
    var savedTheme = localStorage.getItem('hasnaa_theme');
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      document.documentElement.classList.add('dark');
    }
    var savedLang = localStorage.getItem('hasnaa_lang');
    if (savedLang === 'en') {
      document.documentElement.lang = 'en';
      document.documentElement.dir = 'ltr';
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ar"
      dir="rtl"
      suppressHydrationWarning
      className={`${cairo.variable} ${plusJakarta.variable} ${playfair.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="bg-cream text-espresso dark:bg-obsidian dark:text-ivoryText transition-colors duration-300 antialiased selection:bg-gold selection:text-white">
        <StoreProvider>
          <ToastContainer />
          <AnnouncementBar />
          <Header />
          {children}
          <Footer />
          <QuickViewModal />
          <CartDrawer />
          <CheckoutModal />
        </StoreProvider>
      </body>
    </html>
  );
}

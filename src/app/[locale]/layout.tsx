import { NextIntlClientProvider } from 'next-intl';
import GoogleAdSense from "@/components/GoogleAdSense";
import { GoogleTagManager } from '@next/third-parties/google';

import Header from "@/components/Header";
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { Geist, Geist_Mono, Sofia_Sans, Sofia_Sans_Extra_Condensed } from "next/font/google";
import { notFound } from "next/navigation";
import { routing, Link } from '../../i18n/routing';

import SiegeHeader from "@/components/siege/SiegeHeader";
import SiegeFooter from "@/components/siege/SiegeFooter";
import { hasNewDesign } from "@/i18n/locales";

import "../globals.css";
import "../siege.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: 'swap',
});

// 2027 design (see siege.css). Not preloaded: only some languages use it for now.
const siegeText = Sofia_Sans({
  variable: "--font-siege-text",
  subsets: ["latin", "latin-ext", "cyrillic"],
  display: 'swap',
  preload: false,
});

const siegeDisplay = Sofia_Sans_Extra_Condensed({
  variable: "--font-siege-display",
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: "900",
  display: 'swap',
  preload: false,
});

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Metadata' });

  return {
    title: t('title'),
    description: t('description'),
    keywords: ["Rainbow Six Siege", "R6 Countdown", "Season End Date", "R6 Timer", "Rainbow 6 Season"],
    metadataBase: new URL('https://r6countdown.com'),
    openGraph: { siteName: 'R6 Countdown', type: 'website' },
  };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // Ensure that the incoming `locale` is valid
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }
  setRequestLocale(locale);

  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();
  const newDesign = hasNewDesign(locale);

  return (
    <html lang={locale}>
      <body className={`${geistSans.variable} ${geistMono.variable} ${siegeText.variable} ${siegeDisplay.variable} antialiased min-h-screen flex flex-col`}>
        <GoogleTagManager gtmId="GTM-P6XC5D6L" />
        <NextIntlClientProvider messages={messages}>
          <GoogleAdSense pId={process.env.NEXT_PUBLIC_ADSENSE_ID || ""} />
          {newDesign ? <SiegeHeader /> : <Header />}
          {children}

          {newDesign ? <SiegeFooter locale={locale} /> : (
          <footer className="w-full max-w-[1600px] mx-auto p-6 md:py-12 flex flex-col items-center gap-6 mt-12 border-t border-white/5">
            <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
              <Link href="/about" className="hover:text-r6-orange transition-colors">
                {messages.Footer.about}
              </Link>
              <Link href="/contact" className="hover:text-r6-orange transition-colors">
                {messages.Footer.contact}
              </Link>
              <Link href="/legal/privacy" className="hover:text-r6-orange transition-colors">
                {messages.Footer.privacy}
              </Link>
              <Link href="/legal/terms" className="hover:text-r6-orange transition-colors">
                {messages.Footer.terms}
              </Link>
            </div>
            <p className="text-xs text-gray-600 text-center max-w-lg">
              Rainbow Six Siege is a registered trademark of Ubisoft. This site is a fan-made tool and is not affiliated with Ubisoft.
            </p>
          </footer>
          )}

        </NextIntlClientProvider>
      </body>
    </html>
  );
}

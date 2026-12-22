import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { NextIntlClientProvider } from 'next-intl'
import { getLocale, getMessages } from 'next-intl/server'
import { getDir } from '@/i18n/routing'
import { Providers } from '@/components/providers/Providers'
import { LocaleProvider } from '@/components/i18n/LocaleProvider'

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-plex-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Nezuko | HR Portal",
    template: "%s | Nezuko",
  },
  description:
    "Secure HR Management System — Streamline workforce management with AI-powered tools",
  openGraph: {
    title: "Nezuko | HR Portal",
    description:
      "Secure HR Management System — Streamline workforce management with AI-powered tools",
    url: "https://nezuko.com",
    siteName: "Nezuko",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 400,
        height: 400,
        alt: "Nezuko",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nezuko | HR Portal",
    description:
      "Secure HR Management System — Streamline workforce management with AI-powered tools",
    images: ["/logo.png"],
  },
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f8fa" },
    { media: "(prefers-color-scheme: dark)", color: "#070b1f" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale()
  const messages = await getMessages()
  const dir = getDir(locale)

  return (
    <html
      lang={locale}
      dir={dir}
      suppressHydrationWarning
      className={`${jakarta.variable} ${plexArabic.variable}`}
    >
      <head />
      <body
        className="min-h-screen bg-background font-sans text-content antialiased"
        suppressHydrationWarning
      >
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Providers>
            <LocaleProvider>
              {children}
            </LocaleProvider>
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

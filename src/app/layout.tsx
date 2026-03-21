import './globals.css';

import type { Metadata } from 'next';
import { Instrument_Serif, Inter } from 'next/font/google';
import Footer from '@/components/layout/footer';
import { Navbar } from '@/components/layout/navbar';
import { NavigationProvider } from '@/components/providers/navigation-provider';
import { LocaleProvider } from '@/components/providers/locale-provider';
import { getLocale } from '@/lib/locale';
import { StyleGlideProvider } from '@/components/providers/styleglide-provider';
import { ThemeProvider } from '@/components/providers/theme-provider';
import { cn } from '@/lib/utils';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

const instrumentSerif = Instrument_Serif({
  variable: '--font-instrument-serif',
  subsets: ['latin'],
  weight: ['400'],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Gabriel de Oliveira Silva — Portfólio',
    template: '%s | Gabriel de Oliveira Silva',
  },
  description:
    'Portfólio de Gabriel de Oliveira Silva: desenvolvimento web, front-end, projetos em Laravel e WordPress, formação em ADS na FMU.',
  keywords: [
    'Gabriel de Oliveira Silva',
    'Desenvolvimento web',
    'Front-end',
    'Laravel',
    'WordPress',
    'FMU',
    'Portfólio',
  ],
  authors: [{ name: 'Gabriel de Oliveira Silva' }],
  creator: 'Gabriel de Oliveira Silva',
  publisher: 'Gabriel de Oliveira Silva',
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: '/favicon/favicon.ico', sizes: '48x48' },
      { url: '/favicon/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicon/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon/favicon.ico' },
    ],
    apple: [{ url: '/favicon/apple-touch-icon.png', sizes: '180x180' }],
    shortcut: [{ url: '/favicon/favicon.ico' }],
  },
  openGraph: {
    title: 'Gabriel de Oliveira Silva — Portfólio',
    description:
      'Desenvolvimento web, front-end e projetos em Laravel, WordPress e Figma.',
    siteName: 'Gabriel de Oliveira Silva',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Gabriel de Oliveira Silva — Portfólio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gabriel de Oliveira Silva — Portfólio',
    description:
      'Desenvolvimento web, front-end e projetos em Laravel, WordPress e Figma.',
    images: ['/og-image.jpg'],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();

  return (
    <html lang={locale === 'en' ? 'en' : 'pt-BR'} suppressHydrationWarning>
      <body
        className={cn(
          'flex h-fit min-h-screen flex-col antialiased',
          inter.variable,
          instrumentSerif.variable,
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          disableTransitionOnChange
        >
          <NavigationProvider>
            <StyleGlideProvider />

            <LocaleProvider initialLocale={locale}>
              <Navbar initialBannerVisible={false} />
              <main className="flex min-h-0 flex-1 flex-col">{children}</main>
              <Footer />
            </LocaleProvider>
          </NavigationProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

import { NextIntlClientProvider, useMessages, useLocale } from 'next-intl';
import ClientLayoutShell from '@/components/shell/ClientLayoutShell';
import '@/app/globals.css';
import Head from 'next/head';

export default function LocaleLayout({ children }: { children: React.ReactNode }) {
  const messages = useMessages();
  const locale = useLocale();

  return (
    <html lang={locale} className="bg-[#0b0b0f] text-white">
      <Head>
        {/* 🔄 Preload фоновой текстуры навбара */}
        <link rel="preload" href="/image/navbar/grunge-nav.jpg" as="image" />
        <link rel="preload" href="/image/navbar/grunge.jpg" as="image" />
        <link rel="preload" href="/image/navbar/grunge-footer.jpg" as="image" />
      </Head>
      <body className="antialiased selection:bg-white/10 selection:text-white">
        <NextIntlClientProvider messages={messages} locale={locale}>
          <ClientLayoutShell>{children}</ClientLayoutShell>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

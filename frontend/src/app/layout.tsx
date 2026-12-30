import type { Metadata, Viewport } from 'next';
import { headers } from 'next/headers';
import { Be_Vietnam_Pro, JetBrains_Mono, Manrope } from 'next/font/google';
import './globals.css';

const manrope = Manrope({
  subsets: ['latin', 'vietnamese'],
  weight: ['600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0E1116' },
    { media: '(prefers-color-scheme: light)', color: '#F1F4F8' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL('https://nguyenkhang.is-a.dev'),
  title: 'Nguyễn Khang — Portfolio',
  description:
    'Trang giới thiệu các dự án ứng dụng web, phần mềm desktop và công cụ dòng lệnh của Nguyễn Khang.',
  keywords: ['Nguyen Khang', 'Portfolio', 'Next.js', 'React', '.NET 10', 'Tauri', 'Rust'],
  authors: [{ name: 'Nguyen Khang' }],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Nguyễn Khang — Portfolio',
    description:
      'Trang giới thiệu các dự án ứng dụng web, phần mềm desktop và công cụ dòng lệnh của Nguyễn Khang.',
    url: 'https://nguyenkhang.is-a.dev',
    siteName: 'nguyenkhang.is-a.dev',
    type: 'website',
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: '/icon.svg',
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const headersList = await headers();
  const nonce = headersList.get('x-nonce') || undefined;

  return (
    <html
      lang="vi"
      suppressHydrationWarning
      className={`${manrope.variable} ${beVietnamPro.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          nonce={nonce}
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var s = localStorage.getItem('nguyenkhang_portfolio_theme');
                var t = (s === 'light' || s === 'dark') ? s : 'dark';
                document.documentElement.setAttribute('data-theme', t);
                document.documentElement.classList.remove('dark', 'light');
                document.documentElement.classList.add(t);
                document.documentElement.style.colorScheme = t;
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className="min-h-[100dvh] antialiased">
        {children}
      </body>
    </html>
  );
}

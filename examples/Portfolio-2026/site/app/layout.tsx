import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Miguel Forero — Product designer & AI builder',
  description:
    'The portfolio of Miguel Forero: a product designer who builds with AI. A system you navigate — design work, the lab, the person.',
  icons: { icon: '/icon.svg' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Boska + Supreme (Fontshare), Spline Sans Mono (Google) — direction.md */}
        <link
          href="https://api.fontshare.com/v2/css?f[]=boska@500,600,700,400&f[]=supreme@400,500&display=swap"
          rel="stylesheet"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Spline+Sans+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

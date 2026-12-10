
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ALANKARI EVENTS — Designed to be remembered',
  description:
    'Thoughtfully planned weddings, celebrations and event experiences by ALANKARI EVENTS.',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        style={{
          '--font-display': '"Cormorant Garamond", Georgia, serif',
          '--font-sans': '"Manrope", Arial, sans-serif',
        } as React.CSSProperties}
      >
        {children}
      </body>
    </html>
  );
}

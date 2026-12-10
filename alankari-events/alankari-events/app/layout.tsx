import type { Metadata } from 'next';
import './globals.css';

const siteUrl = 'https://alankari-events.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'ALANKARI EVENTS | Wedding & Event Planners in Hyderabad',
    template: '%s | ALANKARI EVENTS',
  },
  description:
    'ALANKARI EVENTS creates thoughtfully designed weddings, celebrations and event experiences in Hyderabad. Explore our event styling, planning and production services.',
  applicationName: 'ALANKARI EVENTS',
  keywords: [
    'Alankari Events',
    'event planners in Hyderabad',
    'wedding decorators in Hyderabad',
    'wedding event design',
    'event planning Hyderabad',
    'wedding stage decoration',
    'celebration planning',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: 'ALANKARI EVENTS',
    title: 'ALANKARI EVENTS | Wedding & Event Planners in Hyderabad',
    description:
      'Thoughtfully designed weddings, celebrations and event experiences in Hyderabad.',
    images: [
      {
        url: '/images/05-golden-wedding-stage.jpg',
        width: 1200,
        height: 630,
        alt: 'Wedding stage styling by ALANKARI EVENTS',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ALANKARI EVENTS | Wedding & Event Planners in Hyderabad',
    description:
      'Thoughtfully designed weddings, celebrations and event experiences in Hyderabad.',
    images: ['/images/05-golden-wedding-stage.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  verification: {
    google: 'nmBAaB5vqyhcogprLfcy77SLnYTUcDvjJqTxvkmfz7g',
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'ALANKARI EVENTS',
  url: siteUrl,
  image: `${siteUrl}/images/05-golden-wedding-stage.jpg`,
  description:
    'Event design, planning and production for weddings and celebrations in Hyderabad.',
  telephone: '+918328312720',
  email: 'SAITEJA200000000@GMAIL.COM',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Gajanana Vyayamshala, Hari Bowli Road',
    addressLocality: 'Hyderabad',
    postalCode: '500065',
    addressRegion: 'Telangana',
    addressCountry: 'IN',
  },
  areaServed: {
    '@type': 'City',
    name: 'Hyderabad',
  },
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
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

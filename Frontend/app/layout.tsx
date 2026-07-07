import type { Metadata } from 'next';
import { ReactNode } from 'react';
import '../styles/globals.css';

export const metadata: Metadata = {
  title: 'RRYO Technologies - AI-Powered Lending Platform',
  description: 'Approve loans in under 5 minutes with RRYO AI-powered Loan Origination System, Digital KYC, and automated underwriting for Banks, NBFCs, and FinTechs.',
  keywords: 'RRYO, Lending Platform, Loan Origination System, LOS, LMS, Digital KYC, AI Underwriting, FinTech',
  authors: [{ name: 'RRYO Technologies' }],
  openGraph: {
    title: 'RRYO Technologies - AI-Powered Lending Platform',
    description: 'Approve loans in under 5 minutes',
    url: 'https://rryo.com',
    type: 'website',
    images: [{ url: '/logo.png', width: 1080, height: 1080 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RRYO Technologies',
    description: 'AI-Powered Lending Platform',
    images: ['/logo.png'],
  },
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
    shortcut: '/logo.png',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/png" href="/logo.png" />
        <link rel="apple-touch-icon" href="/logo.png" />
        <meta name="theme-color" content="#0057FF" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}

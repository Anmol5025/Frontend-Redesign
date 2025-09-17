import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import '../styles/globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-playfair-display',
})

// ✅ Moved viewport to separate export
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#4a7c59' },
    { media: '(prefers-color-scheme: dark)', color: '#50c878' },
  ],
}

// ✅ Added metadataBase to fix Open Graph image warning
export const metadata: Metadata = {
  metadataBase: new URL('https://diltak.ai'), // Or use localhost during development
  title: 'Diltak.ai - Enterprise Mental Health Analytics Platform',
  description:
    'HIPAA-compliant mental health analytics platform for enterprises, educational institutions, and healthcare providers. AI-powered wellness solutions with white-label integration.',
  keywords: [
    'mental health',
    'wellness analytics',
    'enterprise healthcare',
    'HIPAA compliant',
    'AI wellness',
    'workplace wellness',
    'mental health platform',
    'healthcare analytics',
  ],
  authors: [{ name: 'Diltak.ai Team' }],
  creator: 'Diltak.ai',
  publisher: 'Diltak.ai',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://diltak.ai',
    title: 'Diltak.ai - Enterprise Mental Health Analytics Platform',
    description:
      'HIPAA-compliant mental health analytics platform for enterprises, educational institutions, and healthcare providers.',
    siteName: 'Diltak.ai',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Diltak.ai - Enterprise Mental Health Analytics Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Diltak.ai - Enterprise Mental Health Analytics Platform',
    description:
      'HIPAA-compliant mental health analytics platform for enterprises, educational institutions, and healthcare providers.',
    images: ['/og-image.jpg'],
    creator: '@diltak_ai',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body
        className={`${inter.variable} ${playfairDisplay.variable} min-h-screen bg-background font-modern-sans antialiased`}
      >
        {children}
      </body>
    </html>
  )
}

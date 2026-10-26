import React from "react"
import type { Metadata, Viewport } from 'next'
import { Bodoni_Moda, Raleway, Cormorant_Garamond, Cairo } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { CartProvider } from '@/components/boty/cart-context'
import { LangProvider } from '@/components/boty/lang-context'
import './globals.css'

const raleway = Raleway({ 
  subsets: ["latin"],
  variable: '--font-raleway',
  weight: ['300', '400', '500', '600'],
  display: 'swap',
});

const bodoniModa = Bodoni_Moda({ 
  subsets: ["latin"],
  variable: '--font-bodoni',
  weight: ['400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
  display: 'swap',
});

const cormorantGaramond = Cormorant_Garamond({ 
  subsets: ["latin"],
  variable: '--font-cormorant',
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: '--font-cairo',
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'COSRED MAROC — Beauté & Soins Naturels',
  description: 'Soins personnels, capillaires et beauté naturels de qualité supérieure. Rayonnez en douceur avec COSRED.',
  generator: 'v0.app',
  keywords: ['soins de la peau', 'soins capillaires', 'naturel', 'biologique', 'beauté', 'soins du corps', 'cruelty-free'],
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#F2F6EA',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  minimumScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Zain:ital,wght@0,200;0,300;0,400;0,700;0,800;0,900;1,300;1,400&display=swap" rel="stylesheet" />
      </head>
      <body suppressHydrationWarning className={`${raleway.variable} ${bodoniModa.variable} ${cormorantGaramond.variable} ${cairo.variable} font-sans antialiased`}>
        <LangProvider>
          <CartProvider>
            {children}
          </CartProvider>
        </LangProvider>
        <Analytics />
      </body>
    </html>
  )
}

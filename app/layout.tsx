import { Analytics } from '@vercel/analytics/next'
import { Alfa_Slab_One, Geist_Mono, Inter } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const alfaSlabOne = Alfa_Slab_One({
  weight: '400',
  style: 'normal',
  subsets: ['latin'],
  variable: '--font-alfa',
})
const inter = Inter({ subsets: ['latin'], variable: '--font-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono' })

export const metadata: Metadata = {
  title: 'Shubham Ads & Prints — #1 Banner & Commercial Printing in North Gujarat | Mehsana',
  description:
    'Shubham Ads & Prints is North Gujarat’s #1 ranked banner printing and commercial print partner in Mehsana (384002). Flex & banner printing, digital printing, advanced UV offset, barcode job works, adhesive stickers, and custom accounting books.',
  keywords: [
    'Shubham Ads & Prints',
    'Banner Printing North Gujarat',
    'Flex Printing Mehsana',
    'Printing Services Mehsana',
    'UV Offset Printing Gujarat',
    'Digital Printing Mehsana',
    'Barcode Printing Job Works',
    'Account Book Printing Mehsana',
    'Adhesive Paper Offset Printing',
    'Advertising Agency Mehsana 384002',
  ],
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        sizes: '32x32',
        type: 'image/png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        sizes: '32x32',
        type: 'image/png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#FDF0D5',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body
        className={`${alfaSlabOne.variable} ${inter.variable} ${geistMono.variable} font-sans antialiased`}
      >
        {children}
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  )
}

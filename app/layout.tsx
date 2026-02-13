import type { Metadata, Viewport } from 'next'
import { Montserrat } from 'next/font/google'

import './globals.css'

const montserrat = Montserrat({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-montserrat',
})

export const metadata: Metadata = {
  title: 'Qazaq Bala - Kazakh Language Learning for Kids',
  description:
    'Interactive educational app teaching Kazakh language literacy through phonics, storytelling, and cultural gamification for children ages 2-9.',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  themeColor: '#2DD4BF',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="kk">
      <body className={`${montserrat.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}

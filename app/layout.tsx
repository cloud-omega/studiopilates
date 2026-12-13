import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Studio Pilates Magleides | Pilates em Duque de Caxias',
    template: '%s | Studio Pilates Magleides',
  },
  description:
    'Conheça o Studio Pilates Magleides, no Centro de Duque de Caxias. Consulte horários e disponibilidade pelo WhatsApp.',
  keywords: [
    'Pilates em Duque de Caxias',
    'Studio Pilates Duque de Caxias',
    'Pilates no Centro de Duque de Caxias',
    'Studio Pilates Magleides',
  ],
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Studio Pilates Magleides',
    title: 'Studio Pilates Magleides | Pilates em Duque de Caxias',
    description:
      'Conheça o Studio Pilates Magleides, no Centro de Duque de Caxias. Consulte horários e disponibilidade pelo WhatsApp.',
  },
  twitter: {
    card: 'summary',
    title: 'Studio Pilates Magleides | Pilates em Duque de Caxias',
    description:
      'Conheça o studio no Centro de Duque de Caxias e consulte horários pelo WhatsApp.',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        {children}
        {process.env.VERCEL === '1' && <Analytics />}
      </body>
    </html>
  )
}

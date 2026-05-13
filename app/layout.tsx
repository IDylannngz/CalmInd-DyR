import type { Metadata } from 'next'
import { Poppins, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Dra. María González | Psicóloga Clínica',
  description: 'Consultorio de psicología especializado en terapia individual, de pareja y familiar. Reserva tu turno online y comienza tu camino hacia el bienestar emocional.',
  keywords: ['psicóloga', 'terapia', 'salud mental', 'bienestar emocional', 'turnos online'],
  openGraph: {
    title: 'Dra. María González | Psicóloga Clínica',
    description: 'Tu bienestar emocional comienza hoy. Reserva tu turno online.',
    type: 'website',
  },
}

export const viewport = {
  themeColor: '#8fa88a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${poppins.variable} ${playfair.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

import type { Metadata } from 'next'
import { Nunito, Fraunces } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const nunito = Nunito({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-nunito',
  display: 'swap',
})

const fraunces = Fraunces({ 
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-fraunces',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Lic. Valentina Ríos | Psicóloga Clínica en Pilar',
  description: 'Consultorio de psicología clínica en Pilar, Buenos Aires. Atención presencial y virtual para adolescentes y adultos. Reservá tu turno online y comenzá tu proceso terapéutico.',
  keywords: ['psicóloga', 'psicología clínica', 'terapia', 'salud mental', 'bienestar emocional', 'turnos online', 'Pilar', 'Buenos Aires'],
  openGraph: {
    title: 'Lic. Valentina Ríos | Psicóloga Clínica en Pilar',
    description: 'Un espacio para vos, a tu tiempo. Atención psicológica presencial y virtual en Pilar, Buenos Aires.',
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
    <html lang="es" className={`${nunito.variable} ${fraunces.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

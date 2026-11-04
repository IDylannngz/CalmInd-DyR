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
  title: 'CalmInd Psicología | Encontrá tu equilibrio',
  description: 'Portal de CalmInd Psicología: reservá turnos, consultá tu agenda y encontrá un espacio profesional, humano y confidencial.',
  keywords: ['psicóloga', 'psicología clínica', 'terapia', 'salud mental', 'bienestar emocional', 'turnos online', 'Pilar', 'Buenos Aires'],
  openGraph: {
    title: 'CalmInd Psicología | Encontrá tu equilibrio',
    description: 'Un espacio profesional, humano y confidencial para acompañarte en cada etapa.',
    type: 'website',
  },
  icons: {
    icon: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-lNJBAt3vDLU88vEPj9HqbT3dHLTx4l.jpg',
    shortcut: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-lNJBAt3vDLU88vEPj9HqbT3dHLTx4l.jpg',
  },
}

export const viewport = {
  themeColor: '#8ABBC5',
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

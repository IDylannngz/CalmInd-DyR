import { Analytics } from "@vercel/analytics/next"
import { Providers } from "@/components/providers"
import "./globals.css"

export const metadata = {
  title: "Lic. Valentina Ríos | Turnos y espacio del paciente",
  description: "Reservá tu consulta psicológica y accedé a tu espacio personal del consultorio.",
  icons: {
    icon: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-lNJBAt3vDLU88vEPj9HqbT3dHLTx4l.jpg",
  },
}

export const viewport = {
  themeColor: "#6a8fa3",
}

export default function RootLayout({ children }) {
  return (
    <html lang="es" className="dark" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  )
}

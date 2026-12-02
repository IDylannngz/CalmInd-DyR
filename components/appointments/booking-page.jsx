import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { BookingForm } from "@/components/appointments/booking-form"
import { LOGO_URL } from "@/lib/brand"

export function BookingPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/inicio" className="inline-flex items-center text-sm text-muted-foreground transition-colors hover:text-primary">
            <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" />
            Volver a mi inicio
          </Link>
          <div className="flex items-center gap-3">
            <img src={LOGO_URL} alt="" aria-hidden="true" className="h-8 w-8 rounded-full object-cover" />
            <span className="hidden font-serif font-medium text-foreground sm:inline">Lic. Valentina Ríos</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-12">
        <div className="mb-12 text-center">
          <h1 className="mb-4 font-serif text-3xl font-medium text-foreground md:text-4xl">Reservar turno</h1>
          <p className="mx-auto max-w-xl text-muted-foreground">
            Elegí el día y el horario que mejor se adapte a tu agenda. Una vez reservado, el horario queda asignado a tu cuenta.
          </p>
        </div>
        <BookingForm />
      </main>
    </div>
  )
}

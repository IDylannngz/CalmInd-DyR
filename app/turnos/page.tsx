"use client"

import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { BookingForm } from "@/components/appointments/booking-form"
import { AuthProvider } from "@/lib/auth-context"
import { AppointmentsProvider } from "@/lib/appointments-context"

export default function TurnosPage() {
  return (
    <AuthProvider>
      <AppointmentsProvider>
        <div className="min-h-screen bg-background">
          {/* Header */}
          <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
            <div className="container mx-auto px-4 py-4">
              <div className="flex items-center justify-between">
                <Link
                  href="/"
                  className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Volver al inicio
                </Link>
                <Link href="/" className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="font-serif text-primary text-lg font-semibold">M</span>
                  </div>
                  <span className="font-serif text-foreground font-medium hidden sm:inline">
                    Dra. María González
                  </span>
                </Link>
              </div>
            </div>
          </header>

          {/* Main content */}
          <main className="container mx-auto px-4 py-12">
            <div className="max-w-4xl mx-auto">
              {/* Page header */}
              <div className="text-center mb-12">
                <h1 className="font-serif text-3xl md:text-4xl font-medium text-foreground mb-4">
                  Reservar Turno
                </h1>
                <p className="text-muted-foreground max-w-xl mx-auto">
                  Seleccioná el día y horario que mejor se adapte a tu agenda. 
                  La primera consulta tiene una duración de 50 minutos.
                </p>
              </div>

              {/* Booking form */}
              <BookingForm />
            </div>
          </main>
        </div>
      </AppointmentsProvider>
    </AuthProvider>
  )
}

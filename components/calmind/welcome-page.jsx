"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowRight, CalendarDays, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PricingSection } from "@/components/calmind/pricing-section"
import { useAppointments } from "@/lib/appointments-context"
import { useAuth } from "@/lib/auth-context"
import { LOGO_URL } from "@/lib/brand"
import { STATUS_LABELS, compareAppointments, formatLongDate, todayKey } from "@/lib/booking"

export function WelcomePage() {
  const router = useRouter()
  const { user, isAdmin, logout } = useAuth()
  const { appointments } = useAppointments()

  const today = todayKey()
  const upcomingAppointments = appointments
    .filter((appointment) => appointment.userId === user.id && appointment.date >= today)
    .sort(compareAppointments)

  async function handleLogout() {
    await logout()
    router.replace("/")
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-center gap-3">
            <img src={LOGO_URL} alt="" aria-hidden="true" className="h-9 w-9 rounded-full object-cover" />
            <span className="font-serif font-medium text-foreground">Lic. Valentina Ríos</span>
          </div>
          <div className="flex items-center gap-2">
            {isAdmin && (
              <Button asChild variant="outline" size="sm">
                <Link href="/admin">
                  <Settings aria-hidden="true" />
                  Panel admin
                </Link>
              </Button>
            )}
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              Cerrar sesión
            </Button>
          </div>
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-6xl gap-10 px-6 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">Hola, {user.name.split(" ")[0]}</p>
            <h1 className="font-serif text-4xl font-medium leading-tight text-foreground sm:text-5xl">Tu espacio para cuidarte</h1>
            <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">
              Desde acá podés revisar tus turnos y reservar una nueva consulta. Cada horario reservado queda asignado a tu cuenta.
            </p>
            <Button asChild className="mt-8 h-12 rounded-xl bg-primary px-6 hover:bg-primary/90">
              <Link href="/turnos">
                Reservar un turno
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <section aria-labelledby="my-appointments-title" className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <div className="mb-5 flex items-center gap-3">
              <CalendarDays className="h-5 w-5 text-primary" aria-hidden="true" />
              <h2 id="my-appointments-title" className="font-serif text-xl font-medium text-foreground">Tus próximos turnos</h2>
            </div>
            {upcomingAppointments.length === 0 ? (
              <p className="text-sm text-muted-foreground">Todavía no tenés turnos reservados.</p>
            ) : (
              <ul className="space-y-3">
                {upcomingAppointments.map((appointment) => (
                  <li key={appointment.id} className="flex items-center justify-between gap-3 rounded-lg bg-muted/50 p-4">
                    <div>
                      <p className="text-sm capitalize text-foreground">{formatLongDate(appointment.date)}</p>
                      <p className="text-sm text-muted-foreground">{appointment.time} hs</p>
                    </div>
                    <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                      {STATUS_LABELS[appointment.status]}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
              Para modificar o cancelar un turno, comunicate con el consultorio.
            </p>
          </section>
        </section>
      </main>

      <PricingSection />
    </div>
  )
}

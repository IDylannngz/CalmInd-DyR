"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { CalendarDays, Clock3, Home, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AdminAppointments } from "@/components/admin/admin-appointments"
import { AdminAvailability } from "@/components/admin/admin-availability"
import { useAppointments } from "@/lib/appointments-context"
import { useAuth } from "@/lib/auth-context"
import { todayKey } from "@/lib/booking"

const TABS = [
  { key: "turnos", label: "Turnos", icon: CalendarDays },
  { key: "horarios", label: "Horarios", icon: Clock3 },
]

export function AdminPanel() {
  const router = useRouter()
  const { user, logout } = useAuth()
  const { appointments } = useAppointments()
  const [activeTab, setActiveTab] = useState("turnos")

  const today = todayKey()
  const stats = [
    { label: "Turnos de hoy", value: appointments.filter((item) => item.date === today).length },
    { label: "Próximos turnos", value: appointments.filter((item) => item.date >= today).length },
    {
      label: "Pendientes de confirmar",
      value: appointments.filter((item) => item.status === "pending" && item.date >= today).length,
    },
  ]

  async function handleLogout() {
    await logout()
    router.replace("/")
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div>
            <p className="font-serif text-xl font-medium text-foreground">Panel de administración</p>
            <p className="text-sm text-muted-foreground">{user.name}</p>
          </div>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm">
              <Link href="/inicio">
                <Home aria-hidden="true" />
                Mi inicio
              </Link>
            </Button>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut aria-hidden="true" />
              Cerrar sesión
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-6 py-8">
        <section aria-label="Resumen" className="grid gap-4 sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-xl border border-border bg-card p-5">
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="mt-2 font-serif text-3xl font-medium text-foreground">{stat.value}</p>
            </div>
          ))}
        </section>

        <div role="tablist" aria-label="Secciones del panel" className="flex gap-2 border-b border-border">
          {TABS.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.key
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                id={`admin-tab-${tab.key}`}
                aria-selected={isActive}
                aria-controls="admin-tabpanel"
                onClick={() => setActiveTab(tab.key)}
                className={`-mb-px flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
                  isActive ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {tab.label}
              </button>
            )
          })}
        </div>

        <div role="tabpanel" id="admin-tabpanel" aria-labelledby={`admin-tab-${activeTab}`}>
          {activeTab === "turnos" ? <AdminAppointments /> : <AdminAvailability />}
        </div>
      </main>
    </div>
  )
}

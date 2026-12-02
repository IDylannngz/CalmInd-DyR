"use client"

import { useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { useAppointments } from "@/lib/appointments-context"
import { STATUS_LABELS, compareAppointments, formatLongDate, todayKey } from "@/lib/booking"

const NEXT_STATUS = {
  pending: { status: "confirmed", label: "Confirmar" },
  confirmed: { status: "completed", label: "Marcar completado" },
}

const FILTERS = [
  { key: "upcoming", label: "Próximos" },
  { key: "all", label: "Todos" },
]

export function AdminAppointments() {
  const { appointments, updateAppointmentStatus, releaseSlot } = useAppointments()
  const [filter, setFilter] = useState("upcoming")
  const [busyId, setBusyId] = useState(null)
  const [errorMessage, setErrorMessage] = useState("")

  const visibleAppointments = useMemo(() => {
    const today = todayKey()
    return appointments
      .filter((item) => filter === "all" || item.date >= today)
      .sort(compareAppointments)
  }, [appointments, filter])

  async function runAction(id, action) {
    setBusyId(id)
    setErrorMessage("")
    try {
      await action()
    } catch (error) {
      console.error("No se pudo actualizar el turno:", error)
      setErrorMessage("No pudimos actualizar el turno. Intentá nuevamente.")
    } finally {
      setBusyId(null)
    }
  }

  function handleRelease(appointment) {
    const confirmed = window.confirm(
      `¿Liberar el turno de ${appointment.userName} el ${formatLongDate(appointment.date)} a las ${appointment.time} hs? El horario volverá a estar disponible.`
    )
    if (!confirmed) return
    runAction(appointment.id, () => releaseSlot(appointment.id))
  }

  return (
    <section aria-labelledby="admin-appointments-title" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 id="admin-appointments-title" className="font-serif text-2xl font-medium text-foreground">Turnos reservados</h2>
        <div role="group" aria-label="Filtrar turnos" className="flex gap-2">
          {FILTERS.map((item) => (
            <Button
              key={item.key}
              size="sm"
              variant={filter === item.key ? "default" : "outline"}
              aria-pressed={filter === item.key}
              onClick={() => setFilter(item.key)}
            >
              {item.label}
            </Button>
          ))}
        </div>
      </div>

      {errorMessage && (
        <div role="alert" className="rounded-lg border border-destructive/30 bg-destructive/10 p-3">
          <p className="text-sm text-destructive">{errorMessage}</p>
        </div>
      )}

      {visibleAppointments.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-card p-10 text-center">
          <p className="text-muted-foreground">No hay turnos para mostrar.</p>
        </div>
      ) : (
        <ul className="space-y-3">
          {visibleAppointments.map((appointment) => {
            const nextStatus = NEXT_STATUS[appointment.status]
            const isBusy = busyId === appointment.id
            return (
              <li
                key={appointment.id}
                className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="space-y-1">
                  <p className="font-medium text-foreground">{appointment.userName}</p>
                  <p className="text-sm text-muted-foreground">{appointment.userEmail}</p>
                  <p className="text-sm capitalize text-foreground">
                    {formatLongDate(appointment.date)} · {appointment.time} hs
                  </p>
                  {appointment.notes && <p className="text-sm text-muted-foreground">Motivo: {appointment.notes}</p>}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                    {STATUS_LABELS[appointment.status]}
                  </span>
                  {nextStatus && (
                    <Button
                      size="sm"
                      disabled={isBusy}
                      onClick={() => runAction(appointment.id, () => updateAppointmentStatus(appointment.id, nextStatus.status))}
                    >
                      {nextStatus.label}
                    </Button>
                  )}
                  <Button size="sm" variant="outline" disabled={isBusy} onClick={() => handleRelease(appointment)} className="text-destructive">
                    Liberar turno
                  </Button>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}

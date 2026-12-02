"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { useAppointments } from "@/lib/appointments-context"
import { formatLongDate, formatShortDate, getBookingDays, getSlotId } from "@/lib/booking"
import { cn } from "@/lib/utils"

const STATE_LABELS = {
  free: "Libre",
  booked: "Reservado",
  blocked: "Bloqueado",
}

export function AdminAvailability() {
  const { appointments, getSlotState, blockSlot, releaseSlot } = useAppointments()
  const [days] = useState(() => getBookingDays())
  const [selectedDate, setSelectedDate] = useState(days[0].date)
  const [busySlotId, setBusySlotId] = useState(null)
  const [errorMessage, setErrorMessage] = useState("")

  const selectedDay = days.find((day) => day.date === selectedDate) ?? days[0]

  async function runSlotAction(slotId, action) {
    setBusySlotId(slotId)
    setErrorMessage("")
    try {
      await action()
    } catch (error) {
      console.error("No se pudo actualizar el horario:", error)
      setErrorMessage("No pudimos actualizar el horario. Intentá nuevamente.")
    } finally {
      setBusySlotId(null)
    }
  }

  return (
    <section aria-labelledby="admin-availability-title" className="space-y-6">
      <div>
        <h2 id="admin-availability-title" className="font-serif text-2xl font-medium text-foreground">Disponibilidad</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Bloqueá horarios que no atiendas o liberá turnos reservados.
        </p>
      </div>

      <div role="group" aria-label="Elegir día" className="flex flex-wrap gap-2">
        {days.map((day) => {
          const isSelected = day.date === selectedDay.date
          return (
            <button
              key={day.date}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelectedDate(day.date)}
              className={cn(
                "rounded-lg border px-3 py-2 text-sm capitalize transition-colors",
                isSelected ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:border-primary/50"
              )}
            >
              {formatShortDate(day.date)}
            </button>
          )
        })}
      </div>

      {errorMessage && (
        <div role="alert" className="rounded-lg border border-destructive/30 bg-destructive/10 p-3">
          <p className="text-sm text-destructive">{errorMessage}</p>
        </div>
      )}

      <div className="rounded-xl border border-border bg-card p-5">
        <h3 className="mb-4 font-medium capitalize text-foreground">{formatLongDate(selectedDay.date)}</h3>
        <ul className="divide-y divide-border">
          {selectedDay.times.map((time) => {
            const slotId = getSlotId(selectedDay.date, time)
            const state = getSlotState(selectedDay.date, time)
            const appointment = appointments.find((item) => item.id === slotId)
            const isBusy = busySlotId === slotId
            const stateText =
              state === "booked" && appointment ? `Reservado por ${appointment.userName}` : STATE_LABELS[state]

            return (
              <li key={time} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div>
                  <p className="font-medium text-foreground">{time} hs</p>
                  <p className="text-sm text-muted-foreground">{stateText}</p>
                </div>
                {state === "free" ? (
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={isBusy}
                    onClick={() => runSlotAction(slotId, () => blockSlot(selectedDay.date, time))}
                  >
                    Bloquear
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={isBusy}
                    onClick={() => runSlotAction(slotId, () => releaseSlot(slotId))}
                  >
                    {state === "blocked" ? "Desbloquear" : "Liberar turno"}
                  </Button>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

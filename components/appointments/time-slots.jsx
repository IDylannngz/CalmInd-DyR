"use client"

import { Check, Clock3 } from "lucide-react"
import { cn } from "@/lib/utils"
import { formatLongDate } from "@/lib/booking"

export function TimeSlots({ selectedDate, selectedTime, times, getSlotState, onSelectTime }) {
  if (!selectedDate) {
    return (
      <div className="rounded-xl border border-border bg-card p-6">
        <h3 className="mb-4 font-serif text-xl font-medium text-foreground">Horarios disponibles</h3>
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <Clock3 className="mb-4 h-12 w-12 text-muted-foreground/30" aria-hidden="true" />
          <p className="text-muted-foreground">Seleccioná una fecha para ver los horarios</p>
        </div>
      </div>
    )
  }

  const slots = times.map((time) => ({ time, state: getSlotState(selectedDate, time) }))
  const freeCount = slots.filter((slot) => slot.state === "free").length

  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <h3 className="mb-1 font-serif text-xl font-medium text-foreground">Horarios disponibles</h3>
      <p className="mb-6 text-sm capitalize text-muted-foreground">{formatLongDate(selectedDate)}</p>

      {freeCount === 0 ? (
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <p className="text-muted-foreground">No hay horarios libres para esta fecha.</p>
          <p className="mt-1 text-sm text-muted-foreground">Por favor, seleccioná otra fecha.</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {slots.map(({ time, state }) => {
              const isFree = state === "free"
              const isSelected = selectedTime === time
              return (
                <button
                  key={time}
                  type="button"
                  onClick={() => isFree && onSelectTime(time)}
                  disabled={!isFree}
                  aria-pressed={isSelected}
                  className={cn(
                    "relative rounded-lg border p-3 text-sm font-medium transition-all",
                    isFree && !isSelected && "border-border hover:border-primary/50 hover:bg-primary/5",
                    isSelected && "border-primary bg-primary text-primary-foreground",
                    !isFree && "cursor-not-allowed border-muted bg-muted/50 text-muted-foreground"
                  )}
                >
                  <span className="flex items-center justify-center gap-2">
                    {isSelected && <Check className="h-4 w-4" aria-hidden="true" />}
                    {time}
                  </span>
                  {!isFree && (
                    <span className="absolute right-1 top-1 text-[10px] text-muted-foreground">
                      {state === "blocked" ? "No disponible" : "Ocupado"}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            {freeCount} horarios libres
            {freeCount < slots.length && ` · ${slots.length - freeCount} no disponibles`}
          </p>
        </>
      )}
    </div>
  )
}

"use client"

import { Clock, Check } from "lucide-react"
import { cn } from "@/lib/utils"
import { useAppointments, type TimeSlot } from "@/lib/appointments-context"

interface TimeSlotsProps {
  selectedDate: string | null
  selectedTime: string | null
  onSelectTime: (time: string) => void
}

export function TimeSlots({ selectedDate, selectedTime, onSelectTime }: TimeSlotsProps) {
  const { getAvailableSlots } = useAppointments()
  
  if (!selectedDate) {
    return (
      <div className="bg-card rounded-xl border border-border p-6">
        <h3 className="font-serif text-xl font-medium text-foreground mb-4">
          Horarios Disponibles
        </h3>
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <Clock className="w-12 h-12 text-muted-foreground/30 mb-4" />
          <p className="text-muted-foreground">
            Seleccioná una fecha para ver los horarios disponibles
          </p>
        </div>
      </div>
    )
  }

  const slots = getAvailableSlots(selectedDate)
  const availableSlots = slots.filter(s => s.available)
  const unavailableSlots = slots.filter(s => !s.available)

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr + "T12:00:00")
    return date.toLocaleDateString("es-AR", {
      weekday: "long",
      day: "numeric",
      month: "long",
    })
  }

  return (
    <div className="bg-card rounded-xl border border-border p-6">
      <h3 className="font-serif text-xl font-medium text-foreground mb-1">
        Horarios Disponibles
      </h3>
      <p className="text-sm text-muted-foreground mb-6 capitalize">
        {formatDate(selectedDate)}
      </p>

      {availableSlots.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <p className="text-muted-foreground">
            No hay horarios disponibles para esta fecha.
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            Por favor, seleccioná otra fecha.
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {slots.map((slot) => (
              <button
                key={slot.time}
                onClick={() => slot.available && onSelectTime(slot.time)}
                disabled={!slot.available}
                className={cn(
                  "relative p-3 rounded-lg border text-sm font-medium transition-all",
                  slot.available && selectedTime !== slot.time &&
                    "border-border hover:border-primary/50 hover:bg-primary/5",
                  selectedTime === slot.time &&
                    "border-primary bg-primary text-primary-foreground",
                  !slot.available &&
                    "border-muted bg-muted/50 text-muted-foreground cursor-not-allowed"
                )}
              >
                <span className="flex items-center justify-center gap-2">
                  {selectedTime === slot.time && <Check className="w-4 h-4" />}
                  {slot.time}
                </span>
                {!slot.available && (
                  <span className="absolute top-1 right-1 text-[10px] text-muted-foreground">
                    Ocupado
                  </span>
                )}
              </button>
            ))}
          </div>
          
          <p className="text-xs text-muted-foreground mt-4">
            {availableSlots.length} horarios disponibles
            {unavailableSlots.length > 0 && ` • ${unavailableSlots.length} ocupados`}
          </p>
        </>
      )}
    </div>
  )
}

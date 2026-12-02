"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { toDateKey } from "@/lib/booking"

const WEEKDAYS = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"]
const MONTHS = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
]

function startOfMonth(date) {
  return new Date(date.getFullYear(), date.getMonth(), 1)
}

export function AppointmentCalendar({ days, selectedDate, onSelectDate }) {
  const [currentMonthStart] = useState(() => startOfMonth(new Date()))
  const [visibleMonth, setVisibleMonth] = useState(currentMonthStart)

  const bookableDates = new Set(days.map((day) => day.date))
  const todayKey = toDateKey(new Date())
  const daysInMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 0).getDate()
  const firstWeekday = visibleMonth.getDay()
  const canGoBack = visibleMonth > currentMonthStart

  function changeMonth(offset) {
    setVisibleMonth((current) => new Date(current.getFullYear(), current.getMonth() + offset, 1))
  }

  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="mb-6 flex items-center justify-between">
        <h3 className="font-serif text-xl font-medium text-foreground">
          {MONTHS[visibleMonth.getMonth()]} {visibleMonth.getFullYear()}
        </h3>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={() => changeMonth(-1)} disabled={!canGoBack} aria-label="Mes anterior" className="h-8 w-8">
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button variant="outline" size="icon" onClick={() => changeMonth(1)} aria-label="Mes siguiente" className="h-8 w-8">
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </div>

      <div className="mb-2 grid grid-cols-7 gap-1">
        {WEEKDAYS.map((weekday) => (
          <div key={weekday} className="py-2 text-center text-xs font-medium text-muted-foreground">
            {weekday}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: firstWeekday }).map((_, index) => (
          <div key={`empty-${index}`} className="aspect-square" />
        ))}

        {Array.from({ length: daysInMonth }).map((_, index) => {
          const dayNumber = index + 1
          const dateKey = toDateKey(new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), dayNumber))
          const isBookable = bookableDates.has(dateKey)
          const isSelected = selectedDate === dateKey
          const isToday = dateKey === todayKey

          return (
            <button
              key={dateKey}
              type="button"
              onClick={() => onSelectDate(dateKey)}
              disabled={!isBookable}
              aria-pressed={isSelected}
              className={cn(
                "flex aspect-square items-center justify-center rounded-lg text-sm font-medium transition-all",
                isBookable && !isSelected && "bg-accent/50 text-accent-foreground hover:bg-accent",
                isSelected && "bg-primary text-primary-foreground hover:bg-primary/90",
                !isBookable && "cursor-not-allowed text-muted-foreground/40",
                isToday && !isSelected && "ring-2 ring-primary ring-offset-2 ring-offset-background"
              )}
            >
              {dayNumber}
            </button>
          )
        })}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-border pt-4">
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded bg-accent/50" aria-hidden="true" />
          <span className="text-xs text-muted-foreground">Con horarios</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded bg-primary" aria-hidden="true" />
          <span className="text-xs text-muted-foreground">Seleccionado</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded bg-muted-foreground/20" aria-hidden="true" />
          <span className="text-xs text-muted-foreground">Sin atención</span>
        </div>
      </div>
    </div>
  )
}

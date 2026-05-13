"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useAppointments } from "@/lib/appointments-context"

interface AppointmentCalendarProps {
  selectedDate: string | null
  onSelectDate: (date: string) => void
}

const DAYS = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"]
const MONTHS = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
]

export function AppointmentCalendar({ selectedDate, onSelectDate }: AppointmentCalendarProps) {
  const { availability } = useAppointments()
  const [currentMonth, setCurrentMonth] = useState(new Date())
  
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDay = firstDay.getDay()
    
    return { daysInMonth, startingDay }
  }

  const { daysInMonth, startingDay } = getDaysInMonth(currentMonth)

  const isDateAvailable = (dateStr: string) => {
    return availability.some(a => a.date === dateStr)
  }

  const isPastDate = (date: Date) => {
    return date < today
  }

  const formatDateString = (day: number) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)
    return date.toISOString().split("T")[0]
  }

  const navigateMonth = (direction: "prev" | "next") => {
    setCurrentMonth(prev => {
      const newMonth = new Date(prev)
      if (direction === "prev") {
        newMonth.setMonth(prev.getMonth() - 1)
      } else {
        newMonth.setMonth(prev.getMonth() + 1)
      }
      return newMonth
    })
  }

  const canNavigatePrev = () => {
    const prevMonth = new Date(currentMonth)
    prevMonth.setMonth(currentMonth.getMonth() - 1)
    return prevMonth >= new Date(today.getFullYear(), today.getMonth(), 1)
  }

  return (
    <div className="bg-card rounded-xl border border-border p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-serif text-xl font-medium text-foreground">
          {MONTHS[currentMonth.getMonth()]} {currentMonth.getFullYear()}
        </h3>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => navigateMonth("prev")}
            disabled={!canNavigatePrev()}
            className="h-8 w-8"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => navigateMonth("next")}
            className="h-8 w-8"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Days of week header */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {DAYS.map(day => (
          <div
            key={day}
            className="text-center text-xs font-medium text-muted-foreground py-2"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1">
        {/* Empty cells for days before month starts */}
        {Array.from({ length: startingDay }).map((_, i) => (
          <div key={`empty-${i}`} className="aspect-square" />
        ))}
        
        {/* Days of the month */}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1
          const dateStr = formatDateString(day)
          const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)
          const isPast = isPastDate(date)
          const isAvailable = isDateAvailable(dateStr)
          const isSelected = selectedDate === dateStr
          const isToday = date.toDateString() === today.toDateString()
          const isSunday = date.getDay() === 0

          return (
            <button
              key={day}
              onClick={() => !isPast && isAvailable && !isSunday && onSelectDate(dateStr)}
              disabled={isPast || !isAvailable || isSunday}
              className={cn(
                "aspect-square rounded-lg flex items-center justify-center text-sm font-medium transition-all",
                // Base state
                "hover:bg-muted",
                // Selected state
                isSelected && "bg-primary text-primary-foreground hover:bg-primary/90",
                // Available state
                !isPast && isAvailable && !isSunday && !isSelected && "bg-accent/50 text-accent-foreground hover:bg-accent",
                // Past or unavailable
                (isPast || !isAvailable || isSunday) && "text-muted-foreground/40 cursor-not-allowed hover:bg-transparent",
                // Today indicator
                isToday && !isSelected && "ring-2 ring-primary ring-offset-2 ring-offset-background"
              )}
            >
              {day}
            </button>
          )
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-6 mt-6 pt-4 border-t border-border">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-accent/50" />
          <span className="text-xs text-muted-foreground">Disponible</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-primary" />
          <span className="text-xs text-muted-foreground">Seleccionado</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-muted-foreground/20" />
          <span className="text-xs text-muted-foreground">No disponible</span>
        </div>
      </div>
    </div>
  )
}

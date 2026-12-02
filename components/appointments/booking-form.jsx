"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Calendar, CheckCircle, Clock, Loader2, Mail, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AppointmentCalendar } from "@/components/appointments/calendar"
import { TimeSlots } from "@/components/appointments/time-slots"
import { useAppointments } from "@/lib/appointments-context"
import { useAuth } from "@/lib/auth-context"
import { formatLongDate, getBookingDays } from "@/lib/booking"

const STEPS = [
  { key: "date", label: "Fecha y hora" },
  { key: "details", label: "Tus datos" },
  { key: "confirm", label: "Confirmar" },
]

function SummaryItem({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3 rounded-lg bg-muted/50 p-4">
      <Icon className="mt-0.5 h-5 w-5 text-primary" aria-hidden="true" />
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="font-medium capitalize text-foreground">{value}</p>
      </div>
    </div>
  )
}

export function BookingForm() {
  const { user } = useAuth()
  const { bookAppointment, getSlotState } = useAppointments()
  const [days] = useState(() => getBookingDays())
  const [step, setStep] = useState("date")
  const [selectedDate, setSelectedDate] = useState(null)
  const [selectedTime, setSelectedTime] = useState(null)
  const [contact, setContact] = useState(() => ({ name: user.name, email: user.email, notes: "" }))
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")

  const selectedDay = days.find((day) => day.date === selectedDate)
  const currentStepIndex = STEPS.findIndex((item) => item.key === step)

  function updateContact(field) {
    return (event) => setContact((current) => ({ ...current, [field]: event.target.value }))
  }

  async function handleConfirm() {
    setError("")
    setIsSubmitting(true)
    const result = await bookAppointment({
      date: selectedDate,
      time: selectedTime,
      name: contact.name,
      email: contact.email,
      notes: contact.notes,
    })
    setIsSubmitting(false)
    if (result.success) {
      setStep("success")
    } else {
      setError(result.error)
    }
  }

  if (step === "success") {
    return (
      <div className="mx-auto max-w-lg py-12 text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
          <CheckCircle className="h-10 w-10 text-primary" aria-hidden="true" />
        </div>
        <h2 className="mb-4 font-serif text-3xl font-medium text-foreground">Turno reservado</h2>
        <p className="mb-8 text-muted-foreground">
          Tu horario quedó asignado a tu cuenta. Podés verlo en tu inicio. Para modificarlo, comunicate con el consultorio.
        </p>
        <div className="mb-8 rounded-xl border border-border bg-card p-6 text-left">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Calendar className="h-5 w-5 text-primary" aria-hidden="true" />
              <span className="capitalize text-foreground">{formatLongDate(selectedDate)}</span>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-primary" aria-hidden="true" />
              <span className="text-foreground">{selectedTime} hs</span>
            </div>
            <div className="flex items-center gap-3">
              <User className="h-5 w-5 text-primary" aria-hidden="true" />
              <span className="text-foreground">{contact.name}</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button asChild className="bg-primary hover:bg-primary/90">
            <Link href="/inicio">Ir a mi inicio</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <ol className="mb-8 flex items-center justify-center gap-4" aria-label="Pasos de la reserva">
        {STEPS.map((item, index) => {
          const isDone = index < currentStepIndex
          const isCurrent = index === currentStepIndex
          return (
            <li key={item.key} className="flex items-center gap-4">
              <span
                aria-current={isCurrent ? "step" : undefined}
                className={`flex items-center gap-2 text-sm font-medium ${isCurrent || isDone ? "text-primary" : "text-muted-foreground"}`}
              >
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-sm ${
                    isCurrent ? "bg-primary text-primary-foreground" : isDone ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {index + 1}
                </span>
                <span className="hidden sm:inline">{item.label}</span>
              </span>
              {index < STEPS.length - 1 && <span className={`h-0.5 w-8 sm:w-16 ${isDone ? "bg-primary" : "bg-muted"}`} aria-hidden="true" />}
            </li>
          )
        })}
      </ol>

      {step === "date" && (
        <div className="grid gap-6 lg:grid-cols-2">
          <AppointmentCalendar
            days={days}
            selectedDate={selectedDate}
            onSelectDate={(date) => {
              setSelectedDate(date)
              setSelectedTime(null)
            }}
          />
          <TimeSlots
            selectedDate={selectedDate}
            selectedTime={selectedTime}
            times={selectedDay?.times ?? []}
            getSlotState={getSlotState}
            onSelectTime={setSelectedTime}
          />
          <div className="flex justify-end lg:col-span-2">
            <Button onClick={() => setStep("details")} disabled={!selectedDate || !selectedTime} className="bg-primary hover:bg-primary/90">
              Continuar
            </Button>
          </div>
        </div>
      )}

      {step === "details" && (
        <div className="mx-auto max-w-lg">
          <div className="mb-6 rounded-xl border border-border bg-card p-6">
            <h3 className="mb-4 font-medium text-foreground">Turno seleccionado</h3>
            <div className="flex flex-wrap items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-primary" aria-hidden="true" />
                <span className="capitalize">{formatLongDate(selectedDate)}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>{selectedTime} hs</span>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="mb-6 font-serif text-xl font-medium text-foreground">Tus datos de contacto</h3>
            <div className="space-y-5">
              <div>
                <Label htmlFor="booking-name">Nombre completo</Label>
                <Input id="booking-name" type="text" value={contact.name} onChange={updateContact("name")} required className="mt-1.5" placeholder="Tu nombre" />
              </div>
              <div>
                <Label htmlFor="booking-email">Email</Label>
                <Input id="booking-email" type="email" value={contact.email} onChange={updateContact("email")} required className="mt-1.5" placeholder="tu@email.com" />
              </div>
              <div>
                <Label htmlFor="booking-notes">Motivo de consulta (opcional)</Label>
                <textarea
                  id="booking-notes"
                  value={contact.notes}
                  onChange={updateContact("notes")}
                  rows={3}
                  className="mt-1.5 w-full resize-none rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="Contanos brevemente el motivo de tu consulta"
                />
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-between">
            <Button variant="outline" onClick={() => setStep("date")}>
              <ArrowLeft aria-hidden="true" />
              Volver
            </Button>
            <Button onClick={() => setStep("confirm")} disabled={!contact.name.trim() || !contact.email.trim()} className="bg-primary hover:bg-primary/90">
              Continuar
            </Button>
          </div>
        </div>
      )}

      {step === "confirm" && (
        <div className="mx-auto max-w-lg">
          <div className="mb-6 rounded-xl border border-border bg-card p-6">
            <h3 className="mb-6 font-serif text-xl font-medium text-foreground">Confirmar reserva</h3>
            {error && (
              <div role="alert" className="mb-6 rounded-lg border border-destructive/30 bg-destructive/10 p-3">
                <p className="text-sm text-destructive">{error}</p>
              </div>
            )}
            <div className="space-y-4">
              <SummaryItem icon={Calendar} label="Fecha" value={formatLongDate(selectedDate)} />
              <SummaryItem icon={Clock} label="Horario" value={`${selectedTime} hs`} />
              <SummaryItem icon={User} label="Nombre" value={contact.name} />
              <SummaryItem icon={Mail} label="Email" value={contact.email} />
              {contact.notes.trim() && (
                <div className="rounded-lg bg-muted/50 p-4">
                  <p className="mb-1 text-sm text-muted-foreground">Motivo</p>
                  <p className="text-foreground">{contact.notes}</p>
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-between">
            <Button variant="outline" onClick={() => setStep("details")} disabled={isSubmitting}>
              <ArrowLeft aria-hidden="true" />
              Volver
            </Button>
            <Button onClick={handleConfirm} disabled={isSubmitting} className="bg-primary hover:bg-primary/90">
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                  Reservando...
                </>
              ) : (
                "Confirmar turno"
              )}
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

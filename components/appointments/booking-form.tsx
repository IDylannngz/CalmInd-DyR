"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, Calendar, Clock, User, Mail, Loader2, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AppointmentCalendar } from "@/components/appointments/calendar"
import { TimeSlots } from "@/components/appointments/time-slots"
import { useAppointments } from "@/lib/appointments-context"
import { useAuth } from "@/lib/auth-context"

export function BookingForm() {
  const router = useRouter()
  const { user } = useAuth()
  const { bookAppointment } = useAppointments()
  
  const [step, setStep] = useState<"date" | "details" | "confirm" | "success">("date")
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")
  
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    notes: "",
  })

  const canProceedToDetails = selectedDate && selectedTime
  
  const handleSubmit = async () => {
    if (!selectedDate || !selectedTime) return
    
    setIsSubmitting(true)
    setError("")
    
    const result = await bookAppointment({
      userId: user?.id || "guest",
      userName: formData.name,
      userEmail: formData.email,
      date: selectedDate,
      time: selectedTime,
      notes: formData.notes || undefined,
    })
    
    setIsSubmitting(false)
    
    if (result.success) {
      setStep("success")
    } else {
      setError(result.error || "Error al reservar el turno")
    }
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr + "T12:00:00")
    return date.toLocaleDateString("es-AR", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    })
  }

  if (step === "success") {
    return (
      <div className="max-w-lg mx-auto text-center py-12">
        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-primary" />
        </div>
        <h2 className="font-serif text-3xl font-medium text-foreground mb-4">
          ¡Turno Reservado!
        </h2>
        <p className="text-muted-foreground mb-8">
          Tu turno ha sido reservado exitosamente. Recibirás una confirmación 
          por email con los detalles.
        </p>
        
        <div className="bg-card rounded-xl border border-border p-6 mb-8 text-left">
          <h3 className="font-medium text-foreground mb-4">Detalles del turno</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-primary" />
              <span className="text-foreground capitalize">{formatDate(selectedDate!)}</span>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-primary" />
              <span className="text-foreground">{selectedTime} hs</span>
            </div>
            <div className="flex items-center gap-3">
              <User className="w-5 h-5 text-primary" />
              <span className="text-foreground">{formData.name}</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-primary" />
              <span className="text-foreground">{formData.email}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {user ? (
            <Link href="/dashboard">
              <Button className="bg-primary hover:bg-primary/90">
                Ver mis turnos
              </Button>
            </Link>
          ) : (
            <Link href="/registro">
              <Button className="bg-primary hover:bg-primary/90">
                Crear cuenta para gestionar turnos
              </Button>
            </Link>
          )}
          <Link href="/">
            <Button variant="outline">Volver al inicio</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div>
      {/* Progress steps */}
      <div className="flex items-center justify-center gap-4 mb-8">
        {[
          { key: "date", label: "Fecha y Hora" },
          { key: "details", label: "Tus Datos" },
          { key: "confirm", label: "Confirmar" },
        ].map((s, index) => (
          <div key={s.key} className="flex items-center gap-4">
            <div
              className={`flex items-center gap-2 ${
                step === s.key
                  ? "text-primary"
                  : ["date", "details", "confirm"].indexOf(step) > index
                  ? "text-primary/70"
                  : "text-muted-foreground"
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step === s.key
                    ? "bg-primary text-primary-foreground"
                    : ["date", "details", "confirm"].indexOf(step) > index
                    ? "bg-primary/20 text-primary"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {index + 1}
              </div>
              <span className="hidden sm:inline text-sm font-medium">{s.label}</span>
            </div>
            {index < 2 && (
              <div className={`w-8 sm:w-16 h-0.5 ${
                ["date", "details", "confirm"].indexOf(step) > index
                  ? "bg-primary"
                  : "bg-muted"
              }`} />
            )}
          </div>
        ))}
      </div>

      {step === "date" && (
        <div className="grid lg:grid-cols-2 gap-6">
          <AppointmentCalendar
            selectedDate={selectedDate}
            onSelectDate={(date) => {
              setSelectedDate(date)
              setSelectedTime(null)
            }}
          />
          <TimeSlots
            selectedDate={selectedDate}
            selectedTime={selectedTime}
            onSelectTime={setSelectedTime}
          />
          <div className="lg:col-span-2 flex justify-end">
            <Button
              onClick={() => setStep("details")}
              disabled={!canProceedToDetails}
              className="bg-primary hover:bg-primary/90"
            >
              Continuar
            </Button>
          </div>
        </div>
      )}

      {step === "details" && (
        <div className="max-w-lg mx-auto">
          <div className="bg-card rounded-xl border border-border p-6 mb-6">
            <h3 className="font-medium text-foreground mb-4">Turno seleccionado</h3>
            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-primary" />
                <span className="capitalize">{formatDate(selectedDate!)}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                <span>{selectedTime} hs</span>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-xl border border-border p-6">
            <h3 className="font-serif text-xl font-medium text-foreground mb-6">
              Tus datos de contacto
            </h3>
            
            <div className="space-y-5">
              <div>
                <Label htmlFor="name">Nombre completo</Label>
                <Input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="mt-1.5"
                  placeholder="Tu nombre"
                />
              </div>

              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="mt-1.5"
                  placeholder="tu@email.com"
                />
              </div>

              <div>
                <Label htmlFor="notes">Motivo de consulta (opcional)</Label>
                <textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  rows={3}
                  className="mt-1.5 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                  placeholder="Brevemente, contanos el motivo de tu consulta..."
                />
              </div>
            </div>
          </div>

          <div className="flex justify-between mt-6">
            <Button variant="outline" onClick={() => setStep("date")}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Volver
            </Button>
            <Button
              onClick={() => setStep("confirm")}
              disabled={!formData.name || !formData.email}
              className="bg-primary hover:bg-primary/90"
            >
              Continuar
            </Button>
          </div>
        </div>
      )}

      {step === "confirm" && (
        <div className="max-w-lg mx-auto">
          <div className="bg-card rounded-xl border border-border p-6 mb-6">
            <h3 className="font-serif text-xl font-medium text-foreground mb-6">
              Confirmar reserva
            </h3>
            
            {error && (
              <div className="p-3 bg-destructive/10 border border-destructive/30 rounded-lg mb-6">
                <p className="text-sm text-destructive">{error}</p>
              </div>
            )}

            <div className="space-y-4">
              <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
                <Calendar className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground">Fecha</p>
                  <p className="font-medium text-foreground capitalize">{formatDate(selectedDate!)}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
                <Clock className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground">Horario</p>
                  <p className="font-medium text-foreground">{selectedTime} hs</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
                <User className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground">Nombre</p>
                  <p className="font-medium text-foreground">{formData.name}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
                <Mail className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium text-foreground">{formData.email}</p>
                </div>
              </div>

              {formData.notes && (
                <div className="p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-1">Notas</p>
                  <p className="text-foreground">{formData.notes}</p>
                </div>
              )}
            </div>

            <p className="text-xs text-muted-foreground mt-6">
              Al confirmar, aceptás que te contactemos por email para confirmar 
              el turno y enviarte recordatorios.
            </p>
          </div>

          <div className="flex justify-between">
            <Button variant="outline" onClick={() => setStep("details")}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Volver
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="bg-primary hover:bg-primary/90"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Reservando...
                </>
              ) : (
                "Confirmar Turno"
              )}
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

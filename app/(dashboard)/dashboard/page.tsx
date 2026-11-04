"use client"

import { useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { 
  Calendar, 
  Clock, 
  LogOut, 
  User, 
  Plus, 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  Settings
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { useAuth } from "@/lib/auth-context"
import { useAppointments, type Appointment } from "@/lib/appointments-context"

const statusConfig: Record<Appointment["status"], { label: string; variant: "default" | "secondary" | "destructive" | "outline"; icon: typeof CheckCircle }> = {
  pending: { label: "Pendiente", variant: "secondary", icon: AlertCircle },
  confirmed: { label: "Confirmado", variant: "default", icon: CheckCircle },
  cancelled: { label: "Cancelado", variant: "destructive", icon: XCircle },
  completed: { label: "Completado", variant: "outline", icon: CheckCircle },
}

export default function DashboardPage() {
  const router = useRouter()
  const { user, logout, isLoading: authLoading, isAdmin } = useAuth()
  const { getUserAppointments, cancelAppointment } = useAppointments()

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login")
    }
  }, [user, authLoading, router])

  if (authLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  const appointments = getUserAppointments(user.id)
  const upcomingAppointments = appointments.filter(
    apt => apt.status !== "cancelled" && apt.status !== "completed" && new Date(apt.date) >= new Date()
  )
  const pastAppointments = appointments.filter(
    apt => apt.status === "completed" || apt.status === "cancelled" || new Date(apt.date) < new Date()
  )

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  const handleCancelAppointment = async (appointmentId: string) => {
    await cancelAppointment(appointmentId)
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr + "T12:00:00")
    return date.toLocaleDateString("es-AR", {
      weekday: "short",
      day: "numeric",
      month: "short",
    })
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="font-serif text-primary text-lg font-semibold">V</span>
              </div>
              <span className="font-serif text-foreground font-medium hidden sm:inline">
                Lic. Valentina Ríos
              </span>
            </Link>
            <div className="flex items-center gap-3">
              {isAdmin && (
                <Link href="/admin">
                  <Button variant="outline" size="sm">
                    <Settings className="w-4 h-4 mr-2" />
                    Panel Admin
                  </Button>
                </Link>
              )}
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Salir
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="container mx-auto px-4 py-8">
        {/* Welcome section */}
        <div className="mb-8">
          <h1 className="font-serif text-3xl font-medium text-foreground mb-2">
            Hola, {user.name.split(" ")[0]}
          </h1>
          <p className="text-muted-foreground">
            Gestioná tus turnos y mantené el seguimiento de tu proceso terapéutico.
          </p>
        </div>

        {/* Stats cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-semibold text-foreground">
                    {upcomingAppointments.length}
                  </p>
                  <p className="text-sm text-muted-foreground">Turnos próximos</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-secondary-foreground" />
                </div>
                <div>
                  <p className="text-2xl font-semibold text-foreground">
                    {appointments.filter(a => a.status === "confirmed").length}
                  </p>
                  <p className="text-sm text-muted-foreground">Confirmados</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center">
                  <AlertCircle className="w-6 h-6 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-2xl font-semibold text-foreground">
                    {appointments.filter(a => a.status === "pending").length}
                  </p>
                  <p className="text-sm text-muted-foreground">Pendientes</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center">
                  <User className="w-6 h-6 text-accent-foreground" />
                </div>
                <div>
                  <p className="text-2xl font-semibold text-foreground">
                    {appointments.filter(a => a.status === "completed").length}
                  </p>
                  <p className="text-sm text-muted-foreground">Sesiones totales</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Upcoming appointments */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="font-serif">Mis Turnos</CardTitle>
                <Link href="/turnos">
                  <Button size="sm" className="bg-primary hover:bg-primary/90">
                    <Plus className="w-4 h-4 mr-2" />
                    Nuevo Turno
                  </Button>
                </Link>
              </CardHeader>
              <CardContent>
                {upcomingAppointments.length === 0 ? (
                  <div className="text-center py-12">
                    <Calendar className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
                    <p className="text-muted-foreground mb-4">
                      No tenés turnos programados
                    </p>
                    <Link href="/turnos">
                      <Button variant="outline">Reservar turno</Button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {upcomingAppointments.map((apt) => {
                      const status = statusConfig[apt.status]
                      const StatusIcon = status.icon
                      
                      return (
                        <div
                          key={apt.id}
                          className="flex items-center justify-between p-4 rounded-lg border border-border bg-card hover:bg-muted/50 transition-colors"
                        >
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-lg bg-primary/10 flex flex-col items-center justify-center">
                              <span className="text-xs text-primary font-medium uppercase">
                                {new Date(apt.date + "T12:00:00").toLocaleDateString("es-AR", { weekday: "short" })}
                              </span>
                              <span className="text-lg font-semibold text-primary">
                                {new Date(apt.date + "T12:00:00").getDate()}
                              </span>
                            </div>
                            <div>
                              <p className="font-medium text-foreground">
                                Sesión de terapia
                              </p>
                              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1">
                                  <Clock className="w-3.5 h-3.5" />
                                  {apt.time} hs
                                </span>
                                <span className="capitalize">
                                  {formatDate(apt.date)}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <Badge variant={status.variant} className="gap-1">
                              <StatusIcon className="w-3 h-3" />
                              {status.label}
                            </Badge>
                            {apt.status !== "cancelled" && (
                              <AlertDialog>
                                <AlertDialogTrigger asChild>
                                  <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                                    Cancelar
                                  </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>¿Cancelar turno?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                      Estás por cancelar tu turno del {formatDate(apt.date)} a las {apt.time} hs. 
                                      Esta acción no se puede deshacer.
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel>Volver</AlertDialogCancel>
                                    <AlertDialogAction
                                      onClick={() => handleCancelAppointment(apt.id)}
                                      className="bg-destructive hover:bg-destructive/90"
                                    >
                                      Sí, cancelar
                                    </AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                              </AlertDialog>
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Past appointments */}
            {pastAppointments.length > 0 && (
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle className="font-serif text-lg">Historial</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {pastAppointments.slice(0, 5).map((apt) => {
                      const status = statusConfig[apt.status]
                      
                      return (
                        <div
                          key={apt.id}
                          className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-sm text-muted-foreground capitalize">
                              {formatDate(apt.date)}
                            </span>
                            <span className="text-sm text-foreground">
                              {apt.time} hs
                            </span>
                          </div>
                          <Badge variant={status.variant} className="text-xs">
                            {status.label}
                          </Badge>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile card */}
            <Card>
              <CardHeader>
                <CardTitle className="font-serif text-lg">Mi Perfil</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="font-serif text-2xl font-semibold text-primary">
                      {user.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{user.name}</p>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Miembro desde</span>
                    <span className="text-foreground">
                      {user.createdAt.toLocaleDateString("es-AR", { month: "long", year: "numeric" })}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total sesiones</span>
                    <span className="text-foreground">
                      {appointments.filter(a => a.status === "completed").length}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick contact */}
            <Card>
              <CardHeader>
                <CardTitle className="font-serif text-lg">Contacto Rápido</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <a
                  href="https://wa.me/5491155552847"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full p-3 bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/30 rounded-lg transition-colors text-[#25D366] font-medium text-sm"
                >
                  WhatsApp
                </a>
                <a
                  href="mailto:contacto@valentinariospsicologia.com"
                  className="flex items-center justify-center gap-2 w-full p-3 bg-muted hover:bg-muted/80 border border-border rounded-lg transition-colors text-foreground font-medium text-sm"
                >
                  Email
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}

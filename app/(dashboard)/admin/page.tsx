"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { 
  Calendar,
  Users,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  LogOut,
  Home,
  BarChart3,
  Settings,
  Search,
  Filter,
  MoreVertical,
  Check,
  X
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { useAuth } from "@/lib/auth-context"
import { useAppointments, type Appointment } from "@/lib/appointments-context"

const statusConfig: Record<Appointment["status"], { label: string; variant: "default" | "secondary" | "destructive" | "outline"; icon: typeof CheckCircle }> = {
  pending: { label: "Pendiente", variant: "secondary", icon: AlertCircle },
  confirmed: { label: "Confirmado", variant: "default", icon: CheckCircle },
  cancelled: { label: "Cancelado", variant: "destructive", icon: XCircle },
  completed: { label: "Completado", variant: "outline", icon: CheckCircle },
}

export default function AdminPage() {
  const router = useRouter()
  const { user, logout, isLoading: authLoading, isAdmin } = useAuth()
  const { appointments, updateAppointmentStatus } = useAppointments()
  
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [activeTab, setActiveTab] = useState("overview")

  useEffect(() => {
    if (!authLoading && (!user || !isAdmin)) {
      router.push("/login")
    }
  }, [user, authLoading, isAdmin, router])

  if (authLoading || !user || !isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  // Stats
  const totalAppointments = appointments.length
  const pendingAppointments = appointments.filter(a => a.status === "pending").length
  const confirmedAppointments = appointments.filter(a => a.status === "confirmed").length
  const todayAppointments = appointments.filter(a => {
    const today = new Date().toISOString().split("T")[0]
    return a.date === today && a.status !== "cancelled"
  }).length

  // Unique patients
  const uniquePatients = new Set(appointments.map(a => a.userEmail)).size

  // Filter appointments
  const filteredAppointments = appointments.filter(apt => {
    const matchesSearch = 
      apt.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      apt.userEmail.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || apt.status === statusFilter
    return matchesSearch && matchesStatus
  }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  // Upcoming appointments (next 7 days)
  const upcomingAppointments = appointments
    .filter(apt => {
      const aptDate = new Date(apt.date)
      const today = new Date()
      const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000)
      return aptDate >= today && aptDate <= nextWeek && apt.status !== "cancelled"
    })
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr + "T12:00:00")
    return date.toLocaleDateString("es-AR", {
      weekday: "short",
      day: "numeric",
      month: "short",
    })
  }

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-border bg-card hidden lg:block">
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex items-center gap-3 px-6 py-5 border-b border-border">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
              <span className="font-serif text-primary-foreground text-xl font-semibold">V</span>
            </div>
            <div>
              <span className="font-serif font-medium text-foreground block">Panel Admin</span>
              <span className="text-xs text-muted-foreground">Lic. Valentina Ríos</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-1">
            <button
              onClick={() => setActiveTab("overview")}
              className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                activeTab === "overview" 
                  ? "bg-primary text-primary-foreground" 
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <BarChart3 className="w-5 h-5" />
              Resumen
            </button>
            <button
              onClick={() => setActiveTab("appointments")}
              className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                activeTab === "appointments" 
                  ? "bg-primary text-primary-foreground" 
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <Calendar className="w-5 h-5" />
              Turnos
            </button>
            <button
              onClick={() => setActiveTab("patients")}
              className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                activeTab === "patients" 
                  ? "bg-primary text-primary-foreground" 
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <Users className="w-5 h-5" />
              Pacientes
            </button>
            <button
              onClick={() => setActiveTab("availability")}
              className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                activeTab === "availability" 
                  ? "bg-primary text-primary-foreground" 
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <Clock className="w-5 h-5" />
              Disponibilidad
            </button>
          </nav>

          {/* Footer */}
          <div className="px-4 py-4 border-t border-border space-y-2">
            <Link href="/">
              <Button variant="ghost" size="sm" className="w-full justify-start">
                <Home className="w-4 h-4 mr-2" />
                Ir al sitio
              </Button>
            </Link>
            <Button variant="ghost" size="sm" className="w-full justify-start text-destructive hover:text-destructive" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Cerrar sesión
            </Button>
          </div>
        </div>
      </aside>

      {/* Mobile header */}
      <header className="lg:hidden sticky top-0 z-50 border-b border-border bg-card px-4 py-3">
        <div className="flex items-center justify-between">
          <span className="font-serif font-medium text-foreground">Panel Admin</span>
          <Button variant="ghost" size="sm" onClick={handleLogout}>
            <LogOut className="w-4 h-4" />
          </Button>
        </div>
        {/* Mobile tabs */}
        <div className="flex gap-2 mt-3 overflow-x-auto pb-2">
          {[
            { key: "overview", label: "Resumen", icon: BarChart3 },
            { key: "appointments", label: "Turnos", icon: Calendar },
            { key: "patients", label: "Pacientes", icon: Users },
            { key: "availability", label: "Horarios", icon: Clock },
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                activeTab === tab.key
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              <tab.icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {/* Main content */}
      <main className="lg:ml-64 p-4 lg:p-8">
        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            <div>
              <h1 className="font-serif text-2xl font-medium text-foreground mb-1">
                Resumen
              </h1>
              <p className="text-muted-foreground">
                Vista general del consultorio
              </p>
            </div>

            {/* Stats grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Turnos</p>
                      <p className="text-3xl font-semibold text-foreground mt-1">
                        {totalAppointments}
                      </p>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Calendar className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Turnos Hoy</p>
                      <p className="text-3xl font-semibold text-foreground mt-1">
                        {todayAppointments}
                      </p>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
                      <Clock className="w-6 h-6 text-secondary-foreground" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Pendientes</p>
                      <p className="text-3xl font-semibold text-foreground mt-1">
                        {pendingAppointments}
                      </p>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center">
                      <AlertCircle className="w-6 h-6 text-accent-foreground" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Pacientes</p>
                      <p className="text-3xl font-semibold text-foreground mt-1">
                        {uniquePatients}
                      </p>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center">
                      <Users className="w-6 h-6 text-muted-foreground" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Upcoming appointments */}
            <Card>
              <CardHeader>
                <CardTitle className="font-serif">Próximos Turnos</CardTitle>
              </CardHeader>
              <CardContent>
                {upcomingAppointments.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">
                    No hay turnos programados para los próximos 7 días
                  </p>
                ) : (
                  <div className="space-y-3">
                    {upcomingAppointments.slice(0, 5).map(apt => {
                      const status = statusConfig[apt.status]
                      return (
                        <div
                          key={apt.id}
                          className="flex items-center justify-between p-4 rounded-lg border border-border"
                        >
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-lg bg-primary/10 flex flex-col items-center justify-center">
                              <span className="text-[10px] text-primary font-medium uppercase">
                                {new Date(apt.date + "T12:00:00").toLocaleDateString("es-AR", { weekday: "short" })}
                              </span>
                              <span className="text-lg font-semibold text-primary">
                                {new Date(apt.date + "T12:00:00").getDate()}
                              </span>
                            </div>
                            <div>
                              <p className="font-medium text-foreground">{apt.userName}</p>
                              <p className="text-sm text-muted-foreground">{apt.time} hs</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant={status.variant}>{status.label}</Badge>
                            {apt.status === "pending" && (
                              <div className="flex gap-1">
                                <Button
                                  size="icon"
                                  variant="ghost"
                                  className="h-8 w-8 text-primary hover:text-primary"
                                  onClick={() => updateAppointmentStatus(apt.id, "confirmed")}
                                >
                                  <Check className="w-4 h-4" />
                                </Button>
                                <Button
                                  size="icon"
                                  variant="ghost"
                                  className="h-8 w-8 text-destructive hover:text-destructive"
                                  onClick={() => updateAppointmentStatus(apt.id, "cancelled")}
                                >
                                  <X className="w-4 h-4" />
                                </Button>
                              </div>
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {/* Appointments Tab */}
        {activeTab === "appointments" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="font-serif text-2xl font-medium text-foreground mb-1">
                  Gestión de Turnos
                </h1>
                <p className="text-muted-foreground">
                  Administra todos los turnos del consultorio
                </p>
              </div>
            </div>

            {/* Filters */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Buscar por nombre o email..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-full sm:w-[180px]">
                      <Filter className="w-4 h-4 mr-2" />
                      <SelectValue placeholder="Estado" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos</SelectItem>
                      <SelectItem value="pending">Pendientes</SelectItem>
                      <SelectItem value="confirmed">Confirmados</SelectItem>
                      <SelectItem value="cancelled">Cancelados</SelectItem>
                      <SelectItem value="completed">Completados</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Appointments table */}
            <Card>
              <CardContent className="pt-6">
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Paciente</TableHead>
                        <TableHead>Fecha</TableHead>
                        <TableHead>Hora</TableHead>
                        <TableHead>Estado</TableHead>
                        <TableHead className="text-right">Acciones</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredAppointments.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                            No se encontraron turnos
                          </TableCell>
                        </TableRow>
                      ) : (
                        filteredAppointments.map(apt => {
                          const status = statusConfig[apt.status]
                          return (
                            <TableRow key={apt.id}>
                              <TableCell>
                                <div>
                                  <p className="font-medium">{apt.userName}</p>
                                  <p className="text-sm text-muted-foreground">{apt.userEmail}</p>
                                </div>
                              </TableCell>
                              <TableCell className="capitalize">{formatDate(apt.date)}</TableCell>
                              <TableCell>{apt.time} hs</TableCell>
                              <TableCell>
                                <Badge variant={status.variant}>{status.label}</Badge>
                              </TableCell>
                              <TableCell className="text-right">
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="icon" className="h-8 w-8">
                                      <MoreVertical className="w-4 h-4" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent align="end">
                                    <DropdownMenuItem
                                      onClick={() => updateAppointmentStatus(apt.id, "confirmed")}
                                      disabled={apt.status === "confirmed"}
                                    >
                                      <CheckCircle className="w-4 h-4 mr-2" />
                                      Confirmar
                                    </DropdownMenuItem>
                                    <DropdownMenuItem
                                      onClick={() => updateAppointmentStatus(apt.id, "completed")}
                                      disabled={apt.status === "completed"}
                                    >
                                      <Check className="w-4 h-4 mr-2" />
                                      Marcar completado
                                    </DropdownMenuItem>
                                    <DropdownMenuItem
                                      onClick={() => updateAppointmentStatus(apt.id, "cancelled")}
                                      disabled={apt.status === "cancelled"}
                                      className="text-destructive focus:text-destructive"
                                    >
                                      <XCircle className="w-4 h-4 mr-2" />
                                      Cancelar
                                    </DropdownMenuItem>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </TableCell>
                            </TableRow>
                          )
                        })
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Patients Tab */}
        {activeTab === "patients" && (
          <div className="space-y-6">
            <div>
              <h1 className="font-serif text-2xl font-medium text-foreground mb-1">
                Pacientes
              </h1>
              <p className="text-muted-foreground">
                Lista de pacientes registrados
              </p>
            </div>

            <Card>
              <CardContent className="pt-6">
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Paciente</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Turnos</TableHead>
                        <TableHead>Último turno</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {Array.from(new Set(appointments.map(a => a.userEmail))).map(email => {
                        const patientAppointments = appointments.filter(a => a.userEmail === email)
                        const lastAppointment = patientAppointments.sort((a, b) => 
                          new Date(b.date).getTime() - new Date(a.date).getTime()
                        )[0]
                        
                        return (
                          <TableRow key={email}>
                            <TableCell className="font-medium">
                              {lastAppointment.userName}
                            </TableCell>
                            <TableCell>{email}</TableCell>
                            <TableCell>{patientAppointments.length}</TableCell>
                            <TableCell className="capitalize">
                              {formatDate(lastAppointment.date)}
                            </TableCell>
                          </TableRow>
                        )
                      })}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Availability Tab */}
        {activeTab === "availability" && (
          <div className="space-y-6">
            <div>
              <h1 className="font-serif text-2xl font-medium text-foreground mb-1">
                Disponibilidad
              </h1>
              <p className="text-muted-foreground">
                Configura tus horarios de atención
              </p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="font-serif text-lg">Horarios de Atención</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"].map((day, index) => (
                    <div
                      key={day}
                      className="flex items-center justify-between p-4 rounded-lg border border-border"
                    >
                      <span className="font-medium text-foreground">{day}</span>
                      <div className="flex items-center gap-4">
                        <span className="text-sm text-muted-foreground">
                          {index < 5 ? "09:00 - 20:00" : "09:00 - 14:00"}
                        </span>
                        <Badge variant="outline" className="text-primary border-primary">
                          {index < 5 ? "10 turnos" : "4 turnos"}
                        </Badge>
                      </div>
                    </div>
                  ))}
                  <div className="flex items-center justify-between p-4 rounded-lg border border-border bg-muted/50">
                    <span className="font-medium text-muted-foreground">Domingo</span>
                    <Badge variant="secondary">Cerrado</Badge>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground mt-6">
                  Para modificar los horarios o bloquear días específicos, contactá al soporte técnico.
                </p>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  )
}

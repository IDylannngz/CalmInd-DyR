"use client"

import { createContext, useContext, useState, ReactNode } from "react"

// Appointment types
export interface Appointment {
  id: string
  userId: string
  userName: string
  userEmail: string
  date: string // YYYY-MM-DD format
  time: string // HH:mm format
  status: "pending" | "confirmed" | "cancelled" | "completed"
  notes?: string
  createdAt: Date
}

export interface TimeSlot {
  time: string
  available: boolean
}

export interface DayAvailability {
  date: string
  slots: TimeSlot[]
}

interface AppointmentsContextType {
  appointments: Appointment[]
  availability: DayAvailability[]
  bookAppointment: (data: Omit<Appointment, "id" | "status" | "createdAt">) => Promise<{ success: boolean; error?: string }>
  cancelAppointment: (appointmentId: string) => Promise<{ success: boolean }>
  getUserAppointments: (userId: string) => Appointment[]
  getAvailableSlots: (date: string) => TimeSlot[]
  updateAppointmentStatus: (appointmentId: string, status: Appointment["status"]) => void
}

const AppointmentsContext = createContext<AppointmentsContextType | undefined>(undefined)

// Default time slots
const DEFAULT_SLOTS = [
  "09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00"
]

// Generate availability for next 60 days
function generateDefaultAvailability(): DayAvailability[] {
  const availability: DayAvailability[] = []
  const today = new Date()
  
  for (let i = 1; i <= 60; i++) {
    const date = new Date(today)
    date.setDate(today.getDate() + i)
    
    // Skip Sundays
    if (date.getDay() === 0) continue
    
    // Saturday has fewer hours
    const slots = date.getDay() === 6 
      ? DEFAULT_SLOTS.slice(0, 4).map(time => ({ time, available: true }))
      : DEFAULT_SLOTS.map(time => ({ time, available: true }))
    
    availability.push({
      date: date.toISOString().split("T")[0],
      slots,
    })
  }
  
  return availability
}

// Mock appointments
const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: "apt-1",
    userId: "user-1",
    userName: "Juan Pérez",
    userEmail: "juan@email.com",
    date: new Date(Date.now() + 86400000 * 3).toISOString().split("T")[0], // 3 days from now
    time: "10:00",
    status: "confirmed",
    createdAt: new Date(),
  },
  {
    id: "apt-2",
    userId: "user-1",
    userName: "Juan Pérez",
    userEmail: "juan@email.com",
    date: new Date(Date.now() + 86400000 * 7).toISOString().split("T")[0], // 7 days from now
    time: "14:00",
    status: "pending",
    createdAt: new Date(),
  },
]

export function AppointmentsProvider({ children }: { children: ReactNode }) {
  const [appointments, setAppointments] = useState<Appointment[]>(INITIAL_APPOINTMENTS)
  const [availability, setAvailability] = useState<DayAvailability[]>(generateDefaultAvailability())

  const getAvailableSlots = (date: string): TimeSlot[] => {
    const dayAvailability = availability.find(a => a.date === date)
    if (!dayAvailability) return []
    
    // Mark slots as unavailable if there's already an appointment
    return dayAvailability.slots.map(slot => ({
      ...slot,
      available: slot.available && !appointments.some(
        apt => apt.date === date && apt.time === slot.time && apt.status !== "cancelled"
      ),
    }))
  }

  const bookAppointment = async (
    data: Omit<Appointment, "id" | "status" | "createdAt">
  ): Promise<{ success: boolean; error?: string }> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800))
    
    // Check if slot is available
    const slots = getAvailableSlots(data.date)
    const selectedSlot = slots.find(s => s.time === data.time)
    
    if (!selectedSlot?.available) {
      return { success: false, error: "Este horario ya no está disponible" }
    }
    
    const newAppointment: Appointment = {
      ...data,
      id: `apt-${Date.now()}`,
      status: "pending",
      createdAt: new Date(),
    }
    
    setAppointments(prev => [...prev, newAppointment])
    return { success: true }
  }

  const cancelAppointment = async (appointmentId: string): Promise<{ success: boolean }> => {
    await new Promise(resolve => setTimeout(resolve, 500))
    
    setAppointments(prev =>
      prev.map(apt =>
        apt.id === appointmentId ? { ...apt, status: "cancelled" } : apt
      )
    )
    return { success: true }
  }

  const getUserAppointments = (userId: string): Appointment[] => {
    return appointments
      .filter(apt => apt.userId === userId)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
  }

  const updateAppointmentStatus = (appointmentId: string, status: Appointment["status"]) => {
    setAppointments(prev =>
      prev.map(apt =>
        apt.id === appointmentId ? { ...apt, status } : apt
      )
    )
  }

  return (
    <AppointmentsContext.Provider
      value={{
        appointments,
        availability,
        bookAppointment,
        cancelAppointment,
        getUserAppointments,
        getAvailableSlots,
        updateAppointmentStatus,
      }}
    >
      {children}
    </AppointmentsContext.Provider>
  )
}

export function useAppointments() {
  const context = useContext(AppointmentsContext)
  if (context === undefined) {
    throw new Error("useAppointments must be used within an AppointmentsProvider")
  }
  return context
}

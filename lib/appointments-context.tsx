"use client"

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import { addDoc, collection, doc, onSnapshot, orderBy, query, serverTimestamp, updateDoc } from "firebase/firestore"
import { firestore } from "@/lib/firebase"
import { useAuth } from "@/lib/auth-context"

export interface Appointment { id: string; userId: string; userName: string; userEmail: string; date: string; time: string; status: "pending" | "confirmed" | "cancelled" | "completed"; notes?: string; createdAt: Date }
export interface TimeSlot { time: string; available: boolean }
export interface DayAvailability { date: string; slots: TimeSlot[] }
interface AppointmentsContextType { appointments: Appointment[]; availability: DayAvailability[]; bookAppointment: (data: Omit<Appointment, "id" | "status" | "createdAt">) => Promise<{ success: boolean; error?: string }>; cancelAppointment: (appointmentId: string) => Promise<{ success: boolean }>; getUserAppointments: (userId: string) => Appointment[]; getAvailableSlots: (date: string) => TimeSlot[]; updateAppointmentStatus: (appointmentId: string, status: Appointment["status"]) => Promise<void> }
const AppointmentsContext = createContext<AppointmentsContextType | undefined>(undefined)
const DEFAULT_SLOTS = ["09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00", "18:00"]

function generateAvailability() {
  const days: DayAvailability[] = []
  const today = new Date()
  for (let i = 1; i <= 60; i++) {
    const date = new Date(today)
    date.setDate(today.getDate() + i)
    if (date.getDay() === 0) continue
    days.push({ date: date.toISOString().slice(0, 10), slots: (date.getDay() === 6 ? DEFAULT_SLOTS.slice(0, 4) : DEFAULT_SLOTS).map(time => ({ time, available: true })) })
  }
  return days
}

export function AppointmentsProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const availability = useMemo(generateAvailability, [])

  useEffect(() => {
    const appointmentsQuery = query(collection(firestore, "appointments"), orderBy("date", "asc"))
    return onSnapshot(appointmentsQuery, snapshot => setAppointments(snapshot.docs.map(item => ({ id: item.id, ...item.data(), createdAt: item.data().createdAt?.toDate?.() || new Date() } as Appointment))))
  }, [])

  const getAvailableSlots = (date: string) => {
    const day = availability.find(item => item.date === date)
    if (!day) return []
    return day.slots.map(slot => ({ ...slot, available: !appointments.some(item => item.date === date && item.time === slot.time && item.status !== "cancelled") }))
  }

  async function bookAppointment(data: Omit<Appointment, "id" | "status" | "createdAt">) {
    if (!user) return { success: false, error: "Iniciá sesión para reservar un turno." }
    if (!getAvailableSlots(data.date).some(slot => slot.time === data.time && slot.available)) return { success: false, error: "Este horario no está disponible." }
    try { await addDoc(collection(firestore, "appointments"), { ...data, status: "pending", createdAt: serverTimestamp() }); return { success: true } }
    catch { return { success: false, error: "No pudimos guardar el turno. Intentá nuevamente." } }
  }

  async function cancelAppointment(appointmentId: string) { try { await updateDoc(doc(firestore, "appointments", appointmentId), { status: "cancelled" }); return { success: true } } catch { return { success: false } } }
  function getUserAppointments(userId: string) { return appointments.filter(item => item.userId === userId && item.status !== "cancelled") }
  async function updateAppointmentStatus(appointmentId: string, status: Appointment["status"]) { await updateDoc(doc(firestore, "appointments", appointmentId), { status }) }

  return <AppointmentsContext.Provider value={{ appointments, availability, bookAppointment, cancelAppointment, getUserAppointments, getAvailableSlots, updateAppointmentStatus }}>{children}</AppointmentsContext.Provider>
}

export function useAppointments() { const context = useContext(AppointmentsContext); if (!context) throw new Error("useAppointments must be used within an AppointmentsProvider"); return context }

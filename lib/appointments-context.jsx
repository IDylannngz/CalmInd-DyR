"use client"

import { createContext, useContext, useEffect, useMemo, useState } from "react"
import { collection, doc, onSnapshot, query, runTransaction, serverTimestamp, setDoc, updateDoc, where, writeBatch } from "firebase/firestore"
import { firestore } from "@/lib/firebase"
import { useAuth } from "@/lib/auth-context"
import { getSlotId } from "@/lib/booking"

const AppointmentsContext = createContext(undefined)
const SLOT_TAKEN = "slot-taken"
const GENERIC_BOOKING_ERROR = "No pudimos guardar el turno. Intentá nuevamente."
const PERMISSION_BOOKING_ERROR = "Firestore no permite guardar el turno. Revisá que las reglas de firestore.rules estén publicadas en Firebase."

function getBookingError(error) {
  if (error.message === SLOT_TAKEN) return "Este horario ya fue reservado por otro paciente."
  if (error.code === "permission-denied") return PERMISSION_BOOKING_ERROR
  return GENERIC_BOOKING_ERROR
}

function toRecords(snapshot) {
  return snapshot.docs.map((item) => {
    const data = item.data()
    return { id: item.id, ...data, createdAt: data.createdAt?.toDate?.() ?? new Date() }
  })
}

export function AppointmentsProvider({ children }) {
  const { user, isAdmin } = useAuth()
  const userId = user?.id ?? null
  const [slots, setSlots] = useState([])
  const [appointments, setAppointments] = useState([])

  useEffect(() => {
    if (!userId) return undefined
    return onSnapshot(
      collection(firestore, "slots"),
      (snapshot) => setSlots(toRecords(snapshot)),
      (error) => console.error("No se pudieron leer los horarios:", error),
    )
  }, [userId])

  useEffect(() => {
    if (!userId) return undefined
    const appointmentsRef = collection(firestore, "appointments")
    const source = isAdmin ? appointmentsRef : query(appointmentsRef, where("userId", "==", userId))
    return onSnapshot(
      source,
      (snapshot) => setAppointments(toRecords(snapshot)),
      (error) => console.error("No se pudieron leer los turnos:", error),
    )
  }, [userId, isAdmin])

  const slotsById = useMemo(() => new Map(slots.map((slot) => [slot.id, slot])), [slots])

  function getSlotState(date, time) {
    const slot = slotsById.get(getSlotId(date, time))
    if (!slot) return "free"
    return slot.kind === "blocked" ? "blocked" : "booked"
  }

  async function bookAppointment({ date, time, name, email, notes }) {
    if (!userId) return { success: false, error: "Iniciá sesión para reservar un turno." }

    const id = getSlotId(date, time)
    const slotRef = doc(firestore, "slots", id)
    const appointmentRef = doc(firestore, "appointments", id)

    try {
      await runTransaction(firestore, async (transaction) => {
        const existing = await transaction.get(slotRef)
        if (existing.exists()) throw new Error(SLOT_TAKEN)

        transaction.set(slotRef, { date, time, kind: "booked", createdAt: serverTimestamp() })
        transaction.set(appointmentRef, {
          userId,
          userName: name.trim(),
          userEmail: email.trim(),
          date,
          time,
          notes: notes.trim(),
          status: "pending",
          createdAt: serverTimestamp(),
        })
      })
      return { success: true }
    } catch (error) {
      console.error("No se pudo guardar el turno:", error)
      return { success: false, error: getBookingError(error) }
    }
  }

  async function blockSlot(date, time) {
    await setDoc(doc(firestore, "slots", getSlotId(date, time)), {
      date,
      time,
      kind: "blocked",
      createdAt: serverTimestamp(),
    })
  }

  async function releaseSlot(id) {
    const batch = writeBatch(firestore)
    batch.delete(doc(firestore, "slots", id))
    batch.delete(doc(firestore, "appointments", id))
    await batch.commit()
  }

  async function updateAppointmentStatus(id, status) {
    await updateDoc(doc(firestore, "appointments", id), { status })
  }

  return (
    <AppointmentsContext.Provider
      value={{ slots, appointments, getSlotState, bookAppointment, blockSlot, releaseSlot, updateAppointmentStatus }}
    >
      {children}
    </AppointmentsContext.Provider>
  )
}

export function useAppointments() {
  const context = useContext(AppointmentsContext)
  if (!context) throw new Error("useAppointments must be used within an AppointmentsProvider")
  return context
}

export const ADMIN_EMAIL = "dgnzalez41@gmail.com"
export const ADMIN_UID = "qjVWIguqkiaOZ1eSMRJ021sds683"

export const STATUS_LABELS = {
  pending: "Pendiente",
  confirmed: "Confirmado",
  completed: "Completado",
}

const WEEKDAY_TIMES = ["09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00", "18:00"]
const SATURDAY_TIMES = WEEKDAY_TIMES.slice(0, 4)
const BOOKING_WINDOW_DAYS = 60
const SUNDAY = 0
const SATURDAY = 6

export function toDateKey(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

export function todayKey() {
  return toDateKey(new Date())
}

export function getSlotId(date, time) {
  return `${date}_${time.replace(":", "")}`
}

export function getBookingDays(from = new Date()) {
  const days = []
  for (let offset = 1; offset <= BOOKING_WINDOW_DAYS; offset++) {
    const date = new Date(from.getFullYear(), from.getMonth(), from.getDate() + offset)
    const weekday = date.getDay()
    if (weekday === SUNDAY) continue
    days.push({ date: toDateKey(date), times: weekday === SATURDAY ? SATURDAY_TIMES : WEEKDAY_TIMES })
  }
  return days
}

export function formatLongDate(dateKey) {
  return new Date(`${dateKey}T12:00:00`).toLocaleDateString("es-AR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  })
}

export function formatShortDate(dateKey) {
  return new Date(`${dateKey}T12:00:00`).toLocaleDateString("es-AR", {
    weekday: "short",
    day: "numeric",
    month: "short",
  })
}

export function compareAppointments(a, b) {
  return `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`)
}

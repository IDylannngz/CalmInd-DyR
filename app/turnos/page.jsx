import { SessionGate } from "@/components/calmind/session-gate"
import { BookingPage } from "@/components/appointments/booking-page"

export default function TurnosPage() {
  return (
    <SessionGate>
      <BookingPage />
    </SessionGate>
  )
}

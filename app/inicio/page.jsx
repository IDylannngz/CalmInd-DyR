import { SessionGate } from "@/components/calmind/session-gate"
import { WelcomePage } from "@/components/calmind/welcome-page"

export default function InicioPage() {
  return (
    <SessionGate>
      <WelcomePage />
    </SessionGate>
  )
}

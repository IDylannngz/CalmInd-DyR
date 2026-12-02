import { SessionGate } from "@/components/calmind/session-gate"
import { AdminPanel } from "@/components/admin/admin-panel"

export default function AdminPage() {
  return (
    <SessionGate requireAdmin>
      <AdminPanel />
    </SessionGate>
  )
}

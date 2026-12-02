"use client"

import { AppointmentsProvider } from "@/lib/appointments-context"
import { AuthProvider } from "@/lib/auth-context"

export function Providers({ children }) {
  return (
    <AuthProvider>
      <AppointmentsProvider>{children}</AppointmentsProvider>
    </AuthProvider>
  )
}

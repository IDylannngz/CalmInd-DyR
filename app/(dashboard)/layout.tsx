"use client"

import { AuthProvider } from "@/lib/auth-context"
import { AppointmentsProvider } from "@/lib/appointments-context"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AuthProvider>
      <AppointmentsProvider>
        {children}
      </AppointmentsProvider>
    </AuthProvider>
  )
}

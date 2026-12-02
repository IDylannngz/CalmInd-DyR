"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Loader2 } from "lucide-react"
import { useAuth } from "@/lib/auth-context"

export function SessionLoader() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background">
      <div role="status" aria-live="polite" className="flex items-center gap-3 text-muted-foreground">
        <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
        <span>Cargando tu espacio...</span>
      </div>
    </main>
  )
}

export function SessionGate({ children, requireAdmin = false }) {
  const router = useRouter()
  const { user, isLoading, isAdmin } = useAuth()
  const isAllowed = Boolean(user) && (!requireAdmin || isAdmin)

  useEffect(() => {
    if (isLoading || isAllowed) return
    router.replace(user ? "/inicio" : "/")
  }, [isLoading, isAllowed, user, router])

  if (isLoading || !isAllowed) return <SessionLoader />
  return children
}

import { AuthProvider } from "@/lib/auth-context"
import { LoginPortal } from "@/components/calmind/login-portal"

export default function HomePage() {
  return (
    <AuthProvider>
      <LoginPortal />
    </AuthProvider>
  )
}

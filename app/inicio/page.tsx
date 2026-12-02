import { AuthProvider } from "@/lib/auth-context"
import { WelcomePage } from "@/components/calmind/welcome-page"

export default function InicioPage() {
  return (
    <AuthProvider>
      <WelcomePage />
    </AuthProvider>
  )
}

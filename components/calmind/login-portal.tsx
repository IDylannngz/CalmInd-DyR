"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { CalendarDays, CheckCircle2, Eye, EyeOff, Loader2, ShieldCheck, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAuth } from "@/lib/auth-context"
import { PricingSection } from "@/components/calmind/pricing-section"

const logoUrl = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-lNJBAt3vDLU88vEPj9HqbT3dHLTx4l.jpg"

export function LoginPortal() {
  const router = useRouter()
  const { login, isLoading } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError("")
    const result = await login(email, password)
    if (result.success) router.push("/dashboard")
    else setError(result.error || "No pudimos iniciar sesión.")
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="lg:grid lg:grid-cols-[1.05fr_0.95fr]">
      <section className="relative hidden overflow-hidden bg-[#8aabc0] px-10 py-12 text-white lg:flex lg:flex-col lg:justify-between xl:px-20">
        <div className="absolute -right-36 -top-36 h-96 w-96 rounded-full bg-[#d9d5e3]/50 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-white/20 blur-3xl" />
        <div className="relative z-10">
          <div className="h-32 w-[300px] overflow-hidden rounded-xl"><img src={logoUrl} alt="CalmInd Psicología" className="h-[600px] w-[300px] max-w-none translate-y-[-55px] object-cover object-[center_top]" /></div>
          <p className="mt-10 max-w-lg font-serif text-5xl leading-tight tracking-tight xl:text-6xl">Encontrá tu equilibrio.</p>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-white/85">Un espacio profesional, humano y confidencial para acompañarte en cada etapa.</p>
        </div>
        <div className="relative z-10 grid max-w-xl gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/25 bg-white/10 p-4 backdrop-blur"><Sparkles className="mb-3 h-5 w-5" /><p className="text-sm font-semibold">Acompañamiento</p><p className="mt-1 text-xs text-white/75">Cercano y personalizado</p></div>
          <div className="rounded-2xl border border-white/25 bg-white/10 p-4 backdrop-blur"><CalendarDays className="mb-3 h-5 w-5" /><p className="text-sm font-semibold">Turnos online</p><p className="mt-1 text-xs text-white/75">Elegí día y horario</p></div>
          <div className="rounded-2xl border border-white/25 bg-white/10 p-4 backdrop-blur"><ShieldCheck className="mb-3 h-5 w-5" /><p className="text-sm font-semibold">Privacidad</p><p className="mt-1 text-xs text-white/75">Tu espacio seguro</p></div>
        </div>
        <p className="relative z-10 text-xs text-white/60">© {new Date().getFullYear()} CalmInd Psicología. Todos los derechos reservados.</p>
      </section>

      <section className="flex min-h-screen items-center justify-center px-6 py-10 sm:px-10">
        <div className="w-full max-w-md">
          <div className="mx-auto mb-10 h-24 w-[220px] overflow-hidden rounded-xl lg:hidden"><img src={logoUrl} alt="CalmInd Psicología" className="h-[440px] w-[220px] max-w-none translate-y-[-40px] object-cover object-[center_top]" /></div>
          <div className="mb-8">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-primary">Portal de pacientes</p>
            <h1 className="font-serif text-4xl tracking-tight text-foreground">Iniciá sesión</h1>
            <p className="mt-3 text-muted-foreground">Accedé a tu perfil, consultá tu agenda y reservá tu próximo espacio.</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-5 rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
            {error && <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">{error}</div>}
            <div className="space-y-2"><Label htmlFor="portal-email">Email</Label><Input id="portal-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="tu@email.com" autoComplete="email" required /></div>
            <div className="space-y-2"><div className="flex items-center justify-between"><Label htmlFor="portal-password">Contraseña</Label><Link href="/recuperar-password" className="text-xs text-primary hover:underline">¿La olvidaste?</Link></div><div className="relative"><Input id="portal-password" type={showPassword ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Tu contraseña" autoComplete="current-password" required className="pr-11" /><button type="button" aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"} onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">{showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button></div></div>
            <Button type="submit" disabled={isLoading} className="h-11 w-full bg-primary text-primary-foreground hover:bg-primary/90">{isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Ingresando...</> : "Ingresar a mi cuenta"}</Button>
          </form>
          <p className="mt-6 text-center text-sm text-muted-foreground">¿Es tu primera vez? <Link href="/registro" className="font-semibold text-primary hover:underline">Creá tu cuenta</Link></p>
          <p className="mt-10 text-center text-xs leading-relaxed text-muted-foreground">Al ingresar aceptás nuestras condiciones de uso y política de privacidad.</p>
        </div>
      </section>
      </div>
      <PricingSection />
    </main>
  )
}

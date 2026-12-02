"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, Check, Eye, EyeOff, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { SessionLoader } from "@/components/calmind/session-gate"
import { useAuth } from "@/lib/auth-context"
import { LOGO_URL } from "@/lib/brand"

const PASSWORD_REQUIREMENTS = [
  { label: "Mínimo 6 caracteres", check: (password) => password.length >= 6 },
  { label: "Al menos una letra", check: (password) => /[a-zA-Z]/.test(password) },
  { label: "Al menos un número", check: (password) => /\d/.test(password) },
]

const EMPTY_FORM = { name: "", email: "", password: "", confirmPassword: "" }

export function RegisterPortal() {
  const router = useRouter()
  const { user, isLoading, register } = useAuth()
  const [form, setForm] = useState(EMPTY_FORM)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    if (user) router.replace("/inicio")
  }, [user, router])

  if (isLoading || user) return <SessionLoader />

  function updateField(field) {
    return (event) => setForm((current) => ({ ...current, [field]: event.target.value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError("")

    if (form.password !== form.confirmPassword) {
      setError("Las contraseñas no coinciden")
      return
    }
    if (!PASSWORD_REQUIREMENTS.every((requirement) => requirement.check(form.password))) {
      setError("La contraseña no cumple con todos los requisitos")
      return
    }

    setIsSubmitting(true)
    const result = await register(form.name, form.email, form.password)
    setIsSubmitting(false)
    if (!result.success) setError(result.error)
  }

  return (
    <div className="flex min-h-screen">
      <div className="relative hidden lg:block lg:flex-1">
        <img
          src="https://images.unsplash.com/photo-1499209974431-9dddcece7f88?q=80&w=1200&auto=format&fit=crop"
          alt="Espacio de bienestar"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-foreground/30" />
        <div className="absolute inset-0 flex items-center justify-center p-12">
          <div className="max-w-md text-center text-background">
            <h2 className="mb-4 font-serif text-4xl font-medium">Comenzá tu camino hacia el bienestar</h2>
            <p className="text-background/80">
              Creá tu cuenta para reservar turnos y tener acceso a tu espacio personal del consultorio.
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-center px-4 py-12 sm:px-6 lg:px-20 xl:px-24">
        <div className="mx-auto w-full max-w-sm">
          <Link
            href="/"
            className="mb-8 inline-flex items-center text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" />
            Volver al inicio
          </Link>

          <div className="mb-8">
            <img src={LOGO_URL} alt="Logo del consultorio de la Lic. Valentina Ríos" className="mb-4 h-12 w-12 rounded-full object-cover" />
            <h1 className="font-serif text-3xl font-medium text-foreground">Crear cuenta</h1>
            <p className="mt-2 text-muted-foreground">Completá tus datos para registrarte</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div role="alert" className="rounded-lg border border-destructive/30 bg-destructive/10 p-3">
                <p className="text-sm text-destructive">{error}</p>
              </div>
            )}

            <div>
              <Label htmlFor="name">Nombre completo</Label>
              <Input
                id="name"
                type="text"
                value={form.name}
                onChange={updateField("name")}
                required
                className="mt-1.5"
                placeholder="Tu nombre"
                autoComplete="name"
              />
            </div>

            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={form.email}
                onChange={updateField("email")}
                required
                className="mt-1.5"
                placeholder="tu@email.com"
                autoComplete="email"
              />
            </div>

            <div>
              <Label htmlFor="password">Contraseña</Label>
              <div className="relative mt-1.5">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={updateField("password")}
                  required
                  className="pr-10"
                  placeholder="••••••••"
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((current) => !current)}
                  aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
                </button>
              </div>
              <ul className="mt-2 space-y-1">
                {PASSWORD_REQUIREMENTS.map((requirement) => {
                  const isMet = requirement.check(form.password)
                  return (
                    <li key={requirement.label} className={`flex items-center gap-2 text-xs ${isMet ? "text-primary" : "text-muted-foreground"}`}>
                      <Check className={`h-3 w-3 ${isMet ? "opacity-100" : "opacity-30"}`} aria-hidden="true" />
                      {requirement.label}
                    </li>
                  )
                })}
              </ul>
            </div>

            <div>
              <Label htmlFor="confirmPassword">Confirmar contraseña</Label>
              <div className="relative mt-1.5">
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  value={form.confirmPassword}
                  onChange={updateField("confirmPassword")}
                  required
                  className="pr-10"
                  placeholder="••••••••"
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((current) => !current)}
                  aria-label={showConfirmPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
                >
                  {showConfirmPassword ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
                </button>
              </div>
              {form.confirmPassword && form.password !== form.confirmPassword && (
                <p className="mt-1 text-xs text-destructive">Las contraseñas no coinciden</p>
              )}
            </div>

            <Button type="submit" className="w-full bg-primary hover:bg-primary/90" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                  Creando cuenta...
                </>
              ) : (
                "Crear cuenta"
              )}
            </Button>
          </form>

          <p className="mt-8 text-center text-sm text-muted-foreground">
            ¿Ya tenés cuenta?{" "}
            <Link href="/" className="font-medium text-primary hover:underline">
              Iniciá sesión
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

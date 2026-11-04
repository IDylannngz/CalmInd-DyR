"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowRight, CalendarDays, HeartHandshake, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PricingSection } from "@/components/calmind/pricing-section"
import { useAuth } from "@/lib/auth-context"

const logoUrl = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-lNJBAt3vDLU88vEPj9HqbT3dHLTx4l.jpg"

export function WelcomePage() {
  const router = useRouter()
  const { user, logout, isLoading, isAdmin } = useAuth()

  if (isLoading) return <main className="flex min-h-screen items-center justify-center bg-[#f8f6f2] text-[#65727a]">Cargando tu espacio...</main>
  if (!user) { router.replace("/"); return null }

  return (
    <main className="min-h-screen bg-[#f8f6f2]">
      <header className="border-b border-[#6a8fa3]/15 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-10 lg:px-20">
          <Link href="/inicio" aria-label="CalmInd inicio" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-[#6a8fa3]/15"><img src={logoUrl} alt="" className="h-[190px] w-[95px] max-w-none translate-y-[-35px]" /></span>
            <span className="font-serif text-xl text-[#334c5c]">CalmInd</span>
          </Link>
          <div className="flex items-center gap-3"><span className="hidden text-sm text-[#65727a] sm:block">Hola, {user.name.split(" ")[0]}</span>{isAdmin && <Button asChild variant="outline" className="hidden border-[#6a8fa3]/30 text-[#6a8fa3] sm:inline-flex"><Link href="/admin">Panel admin</Link></Button>}<Button variant="ghost" onClick={() => { logout(); router.push("/") }} className="text-[#65727a]">Cerrar sesión</Button></div>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-16 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:px-20 lg:py-24">
        <div className="flex flex-col justify-center"><p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#6a8fa3]">Tu espacio de bienestar</p><h1 className="max-w-2xl font-serif text-5xl leading-[1.05] tracking-tight text-[#334c5c] sm:text-6xl">Encontrá tu equilibrio.</h1><p className="mt-6 max-w-xl text-lg leading-relaxed text-[#65727a]">Un espacio profesional, humano y confidencial para acompañarte en cada etapa de tu proceso.</p><Button asChild className="mt-8 h-12 w-fit rounded-xl bg-[#6a8fa3] px-6 text-white hover:bg-[#587b8e]"><Link href="/turnos">Ver turnos disponibles <ArrowRight className="ml-2 h-4 w-4" /></Link></Button></div>
        <div className="rounded-[2rem] border border-[#6a8fa3]/15 bg-white p-7 shadow-[0_20px_60px_rgba(106,143,163,0.1)] sm:p-10"><p className="text-sm font-semibold uppercase tracking-[0.15em] text-[#6a8fa3]">Lic. Valentina Ríos</p><h2 className="mt-3 font-serif text-3xl text-[#334c5c]">Un acompañamiento cercano y profesional</h2><p className="mt-5 leading-relaxed text-[#65727a]">Trabajo con adolescentes y adultos desde una mirada clínica, cálida y respetuosa de los tiempos de cada persona.</p><div className="mt-7 space-y-4 border-t border-[#6a8fa3]/15 pt-6 text-sm text-[#65727a]"><div className="flex gap-3"><HeartHandshake className="h-5 w-5 shrink-0 text-[#6a8fa3]" /><span>Sesiones personalizadas según tus necesidades.</span></div><div className="flex gap-3"><ShieldCheck className="h-5 w-5 shrink-0 text-[#6a8fa3]" /><span>Un marco de privacidad, escucha y confianza.</span></div><div className="flex gap-3"><CalendarDays className="h-5 w-5 shrink-0 text-[#6a8fa3]" /><span>Agenda online para elegir tu día y horario.</span></div></div></div>
      </section>
      <PricingSection />
    </main>
  )
}

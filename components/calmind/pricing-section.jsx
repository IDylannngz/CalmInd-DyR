import Link from "next/link"
import { ArrowUpRight, Clock3, Laptop, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

export function PricingSection() {
  return (
    <section aria-labelledby="pricing-title" className="border-t border-[#6a8fa3]/15 bg-[#f8f6f2] px-6 py-20 sm:px-10 lg:px-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#6a8fa3]">Un espacio para vos</p>
          <h2 id="pricing-title" className="max-w-md font-serif text-4xl leading-tight tracking-tight text-[#334c5c] sm:text-5xl">
            Acompañamiento profesional, a tu tiempo.
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-[#65727a]">
            Una consulta pensada para que puedas hablar con libertad, sentirte escuchado y avanzar con herramientas concretas, en un marco de privacidad y confianza.
          </p>
        </div>
        <div className="rounded-[2rem] border border-[#6a8fa3]/20 bg-white p-7 shadow-[0_20px_60px_rgba(106,143,163,0.12)] sm:p-9">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#6a8fa3]/15 pb-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.15em] text-[#6a8fa3]">Consulta individual</p>
              <p className="mt-2 font-serif text-5xl tracking-tight text-[#334c5c]">
                $35.000 <span className="font-sans text-base font-medium text-[#65727a]">ARS</span>
              </p>
            </div>
            <span className="rounded-full bg-[#d4c5b0]/35 px-3 py-1.5 text-xs font-semibold text-[#6f5e4c]">Sesión individual</span>
          </div>
          <ul className="grid gap-4 py-6 text-sm text-[#65727a] sm:grid-cols-3">
            <li className="flex items-center gap-2">
              <Clock3 className="h-4 w-4 text-[#6a8fa3]" aria-hidden="true" />
              60 minutos
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#6a8fa3]" aria-hidden="true" />
              Presencial
            </li>
            <li className="flex items-center gap-2">
              <Laptop className="h-4 w-4 text-[#6a8fa3]" aria-hidden="true" />
              Online
            </li>
          </ul>
          <Button asChild className="h-12 w-full rounded-xl bg-[#6a8fa3] text-white hover:bg-[#587b8e]">
            <Link href="/turnos">
              Reservar consulta
              <ArrowUpRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
          <p className="mt-4 text-center text-xs leading-relaxed text-[#7a858b]">
            Cada horario reservado queda bloqueado para otros pacientes hasta que el consultorio lo libere.
          </p>
        </div>
      </div>
    </section>
  )
}

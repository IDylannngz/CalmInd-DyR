"use client"

import { Shield, Clock, MessageSquare, Heart } from "lucide-react"

const benefits = [
  {
    icon: Shield,
    title: "Confidencialidad Total",
    description: "Todo lo que compartas en sesión está protegido por el secreto profesional. Tu privacidad es mi prioridad.",
  },
  {
    icon: Clock,
    title: "Turnos Flexibles",
    description: "Reserva tu turno online de manera fácil y rápida. Horarios adaptados a tu agenda personal.",
  },
  {
    icon: MessageSquare,
    title: "Atención Virtual",
    description: "Sesiones por videollamada con la misma calidad y calidez que las presenciales, desde donde estés.",
  },
  {
    icon: Heart,
    title: "Acompañamiento Continuo",
    description: "Seguimiento personalizado de tu proceso terapéutico con comunicación entre sesiones si lo necesitas.",
  },
]

export function BenefitsSection() {
  return (
    <section className="py-20 lg:py-32 bg-primary/5">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div>
            <span className="text-sm font-medium text-primary uppercase tracking-wider">
              Por qué elegirnos
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium text-foreground mt-3 mb-6 text-balance">
              Un espacio seguro para tu crecimiento personal
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Mi compromiso es brindarte un acompañamiento profesional de calidad, 
              con un enfoque humano y personalizado que te ayude a alcanzar tus 
              objetivos terapéuticos.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="p-4 bg-background rounded-xl border border-border">
                <p className="font-serif text-3xl font-semibold text-primary">98%</p>
                <p className="text-sm text-muted-foreground mt-1">Pacientes satisfechos</p>
              </div>
              <div className="p-4 bg-background rounded-xl border border-border">
                <p className="font-serif text-3xl font-semibold text-primary">24h</p>
                <p className="text-sm text-muted-foreground mt-1">Respuesta máxima</p>
              </div>
            </div>
          </div>

          {/* Benefits Grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {benefits.map((benefit, index) => (
              <div
                key={benefit.title}
                className="p-6 bg-background rounded-xl border border-border hover:border-primary/30 hover:shadow-md transition-all duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <benefit.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-medium text-foreground mb-2">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

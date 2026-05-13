"use client"

import { 
  User, 
  Users, 
  Heart, 
  Brain, 
  Sparkles, 
  Clock,
  Video,
  MapPin
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const services = [
  {
    icon: User,
    title: "Terapia Individual",
    description: "Espacio personalizado para trabajar en tus objetivos personales, superar obstáculos y desarrollar herramientas para el día a día.",
    duration: "50 min",
    modality: "Presencial / Online",
  },
  {
    icon: Users,
    title: "Terapia de Pareja",
    description: "Mejora la comunicación, resuelve conflictos y fortalece el vínculo con tu pareja en un espacio seguro y neutral.",
    duration: "60 min",
    modality: "Presencial / Online",
  },
  {
    icon: Heart,
    title: "Terapia Familiar",
    description: "Trabaja en la dinámica familiar, mejora las relaciones y encuentra soluciones conjuntas a los desafíos del hogar.",
    duration: "60 min",
    modality: "Presencial",
  },
  {
    icon: Brain,
    title: "Ansiedad y Estrés",
    description: "Aprende técnicas efectivas para manejar la ansiedad, reducir el estrés y recuperar la calma en tu vida cotidiana.",
    duration: "50 min",
    modality: "Presencial / Online",
  },
  {
    icon: Sparkles,
    title: "Desarrollo Personal",
    description: "Descubre tu potencial, trabaja en tu autoestima y desarrolla habilidades para alcanzar tus metas personales y profesionales.",
    duration: "50 min",
    modality: "Presencial / Online",
  },
  {
    icon: Users,
    title: "Orientación Vocacional",
    description: "Acompañamiento en el proceso de elección de carrera o cambio profesional para adolescentes y adultos.",
    duration: "45 min",
    modality: "Presencial / Online",
  },
]

export function ServicesSection() {
  return (
    <section id="servicios" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">
            Servicios
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium text-foreground mt-3 mb-6 text-balance">
            Atención profesional adaptada a tus necesidades
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Ofrezco diferentes modalidades de atención para acompañarte en tu 
            proceso de crecimiento y bienestar emocional.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Card 
              key={service.title}
              className="group bg-card border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
            >
              <CardContent className="p-6">
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>

                {/* Content */}
                <h3 className="font-serif text-xl font-medium text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                  {service.description}
                </p>

                {/* Meta */}
                <div className="flex items-center gap-4 pt-4 border-t border-border">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Clock className="w-3.5 h-3.5" />
                    {service.duration}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    {service.modality.includes("Online") ? (
                      <Video className="w-3.5 h-3.5" />
                    ) : (
                      <MapPin className="w-3.5 h-3.5" />
                    )}
                    {service.modality}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

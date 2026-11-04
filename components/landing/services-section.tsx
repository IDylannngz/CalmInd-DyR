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
    description: "Espacio personalizado para trabajar en tus objetivos, comprender lo que estás viviendo y desarrollar herramientas para el día a día.",
    duration: "50 min",
    modality: "Presencial / Virtual",
  },
  {
    icon: Brain,
    title: "Ansiedad y Estrés",
    description: "Aprendé técnicas efectivas para manejar la ansiedad, reducir el estrés y recuperar la calma en tu vida cotidiana.",
    duration: "50 min",
    modality: "Presencial / Virtual",
  },
  {
    icon: Sparkles,
    title: "Autoestima y Emociones",
    description: "Trabajá en tu autoestima y en el manejo de tus emociones para relacionarte de una forma más sana con vos y con los demás.",
    duration: "50 min",
    modality: "Presencial / Virtual",
  },
  {
    icon: Heart,
    title: "Problemas Familiares y Vínculos",
    description: "Abordá dificultades en tus relaciones y en la dinámica familiar en un espacio de escucha y acompañamiento.",
    duration: "50 min",
    modality: "Presencial / Virtual",
  },
  {
    icon: Users,
    title: "Adolescentes",
    description: "Acompañamiento a adolescentes en un ámbito de confianza, adaptado a cada etapa y a sus necesidades particulares.",
    duration: "50 min",
    modality: "Presencial / Virtual",
  },
  {
    icon: Sparkles,
    title: "Cambios y Crisis Personales",
    description: "Orientación y acompañamiento en cambios importantes y crisis personales, para encontrar nuevas perspectivas y recursos.",
    duration: "50 min",
    modality: "Presencial / Virtual",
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
                    {service.modality.includes("Virtual") ? (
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

"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"

const testimonials = [
  {
    id: 1,
    name: "Carolina M.",
    role: "Paciente desde 2022",
    content: "Después de varios intentos con otros profesionales, encontré en María el acompañamiento que necesitaba. Su calidez y profesionalismo hicieron toda la diferencia en mi proceso terapéutico.",
    avatar: "CM",
  },
  {
    id: 2,
    name: "Martín R.",
    role: "Paciente desde 2021",
    content: "La terapia online fue una solución perfecta para mis horarios. Las sesiones son igual de efectivas y María siempre está disponible cuando la necesito. Muy recomendada.",
    avatar: "MR",
  },
  {
    id: 3,
    name: "Lucía S.",
    role: "Paciente desde 2023",
    content: "Llegué con mucha ansiedad y en pocos meses pude notar cambios significativos. Las herramientas que me brindó María las uso todos los días y realmente funcionan.",
    avatar: "LS",
  },
  {
    id: 4,
    name: "Fernando y Ana",
    role: "Terapia de pareja",
    content: "La terapia de pareja con María nos ayudó a mejorar nuestra comunicación y resolver conflictos que arrastrábamos hace años. Nuestra relación es mucho más sana ahora.",
    avatar: "FA",
  },
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section id="testimonios" className="py-20 lg:py-32 bg-card">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">
            Testimonios
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium text-foreground mt-3 mb-6 text-balance">
            Lo que dicen mis pacientes
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            La satisfacción de mis pacientes es mi mayor recompensa. Aquí comparten 
            sus experiencias de manera anónima.
          </p>
        </div>

        {/* Testimonial Slider */}
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-background rounded-2xl p-8 md:p-12 border border-border shadow-sm">
            {/* Quote Icon */}
            <div className="absolute -top-4 left-8 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <Quote className="w-4 h-4 text-primary-foreground" />
            </div>

            {/* Content */}
            <div className="text-center">
              <p className="text-lg md:text-xl text-foreground leading-relaxed mb-8 font-serif italic">
                {`"${testimonials[currentIndex].content}"`}
              </p>

              {/* Author */}
              <div className="flex flex-col items-center">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                  <span className="font-medium text-primary">
                    {testimonials[currentIndex].avatar}
                  </span>
                </div>
                <p className="font-medium text-foreground">
                  {testimonials[currentIndex].name}
                </p>
                <p className="text-sm text-muted-foreground">
                  {testimonials[currentIndex].role}
                </p>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <Button
                variant="outline"
                size="icon"
                onClick={prevTestimonial}
                className="rounded-full"
                aria-label="Testimonio anterior"
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>

              {/* Dots */}
              <div className="flex items-center gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentIndex
                        ? "bg-primary w-6"
                        : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                    }`}
                    aria-label={`Ir al testimonio ${index + 1}`}
                  />
                ))}
              </div>

              <Button
                variant="outline"
                size="icon"
                onClick={nextTestimonial}
                className="rounded-full"
                aria-label="Siguiente testimonio"
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

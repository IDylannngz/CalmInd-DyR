"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background with subtle pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/30 via-background to-background" />
      
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      
      <div className="relative container mx-auto px-4 lg:px-8 pt-20 pb-16">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">
              Atención presencial y virtual en Pilar
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium text-foreground leading-tight mb-6 animate-fade-in [animation-delay:100ms]">
            <span className="text-balance">Un espacio para vos,</span>
            <br />
            <span className="text-primary">a tu tiempo</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in [animation-delay:200ms] text-pretty">
            Empezar un proceso terapéutico puede ser el primer paso para comprender 
            lo que estás viviendo y encontrar nuevas herramientas para afrontarlo.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in [animation-delay:300ms]">
            <Link href="/turnos">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-base font-medium shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all"
              >
                Reservar Turno
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link href="#sobre-mi">
              <Button 
                variant="outline" 
                size="lg"
                className="px-8 py-6 text-base font-medium border-border hover:bg-muted/50"
              >
                Conocer Más
              </Button>
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="mt-16 pt-8 border-t border-border/50 animate-fade-in [animation-delay:400ms]">
            <div className="flex flex-wrap items-center justify-center gap-8 text-muted-foreground">
              <div className="flex flex-col items-center">
                <span className="text-3xl font-serif font-semibold text-foreground">+6</span>
                <span className="text-sm">Años de experiencia</span>
              </div>
              <div className="w-px h-12 bg-border hidden sm:block" />
              <div className="flex flex-col items-center">
                <span className="text-3xl font-serif font-semibold text-foreground">50 min</span>
                <span className="text-sm">Duración de sesión</span>
              </div>
              <div className="w-px h-12 bg-border hidden sm:block" />
              <div className="flex flex-col items-center">
                <span className="text-3xl font-serif font-semibold text-foreground">MP 98.421</span>
                <span className="text-sm">Matrícula Provincial</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-muted-foreground/50 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  )
}

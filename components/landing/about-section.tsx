"use client"

import { GraduationCap, Heart, Award, BookOpen } from "lucide-react"

const credentials = [
  {
    icon: GraduationCap,
    title: "Licenciada en Psicología",
    description: "Matrícula Provincial MP 98.421",
  },
  {
    icon: Award,
    title: "Orientación clínica",
    description: "Adolescentes y adultos",
  },
  {
    icon: BookOpen,
    title: "6 años de experiencia",
    description: "Acompañamiento terapéutico",
  },
  {
    icon: Heart,
    title: "Atención presencial y virtual",
    description: "Pilar, Buenos Aires",
  },
]

export function AboutSection() {
  return (
    <section id="sobre-mi" className="py-20 lg:py-32 bg-card">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-muted">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop"
                alt="Lic. Valentina Ríos - Psicóloga Clínica"
                className="w-full h-full object-cover"
              />
              {/* Decorative frame */}
              <div className="absolute inset-4 border-2 border-primary/20 rounded-xl pointer-events-none" />
            </div>
            
            {/* Floating card */}
            <div className="absolute -bottom-6 -right-6 bg-background p-6 rounded-xl shadow-xl border border-border max-w-[200px]">
              <p className="font-serif text-4xl font-semibold text-primary mb-1">+6</p>
              <p className="text-sm text-muted-foreground">Años de experiencia profesional</p>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <span className="text-sm font-medium text-primary uppercase tracking-wider">
              Sobre Mí
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium text-foreground mt-3 mb-6 text-balance">
              Comprometida con tu bienestar mental
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Soy Valentina Ríos, Licenciada en Psicología orientada al 
                acompañamiento de adolescentes y adultos. Mi enfoque busca generar 
                un espacio de confianza donde cada persona pueda expresarse libremente 
                y trabajar sobre las situaciones que afectan su bienestar emocional.
              </p>
              <p>
                Tengo un trato cercano y profesional, adaptando el proceso terapéutico 
                a las necesidades de cada paciente. Creo que cada persona tiene dentro 
                de sí los recursos necesarios para afrontar sus dificultades, y mi rol 
                es acompañarte y brindarte nuevas herramientas.
              </p>
              <p>
                Atiendo en mi consultorio de Pilar, Buenos Aires, y también de forma 
                virtual, ofreciendo un espacio seguro, confidencial y libre de juicios 
                donde puedas explorar tus emociones y encontrar nuevas perspectivas.
              </p>
            </div>

            {/* Credentials Grid */}
            <div className="grid sm:grid-cols-2 gap-4 mt-10">
              {credentials.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground text-sm">{item.title}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

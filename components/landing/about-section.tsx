"use client"

import { GraduationCap, Heart, Award, BookOpen } from "lucide-react"

const credentials = [
  {
    icon: GraduationCap,
    title: "Licenciada en Psicología",
    description: "Universidad de Buenos Aires (UBA)",
  },
  {
    icon: Award,
    title: "Especialista en Terapia Cognitivo-Conductual",
    description: "Certificación Internacional",
  },
  {
    icon: BookOpen,
    title: "Posgrado en Psicoterapia",
    description: "Universidad Nacional de La Plata",
  },
  {
    icon: Heart,
    title: "Formación en Mindfulness",
    description: "Centro de Estudios Contemplativos",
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
                alt="Dra. María González - Psicóloga Clínica"
                className="w-full h-full object-cover"
              />
              {/* Decorative frame */}
              <div className="absolute inset-4 border-2 border-primary/20 rounded-xl pointer-events-none" />
            </div>
            
            {/* Floating card */}
            <div className="absolute -bottom-6 -right-6 bg-background p-6 rounded-xl shadow-xl border border-border max-w-[200px]">
              <p className="font-serif text-4xl font-semibold text-primary mb-1">+10</p>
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
                Soy María González, psicóloga clínica con más de 10 años de experiencia 
                acompañando a personas en su camino hacia el bienestar emocional. Mi 
                enfoque integra diversas corrientes terapéuticas para ofrecer un 
                tratamiento personalizado a cada paciente.
              </p>
              <p>
                Creo firmemente que cada persona tiene dentro de sí los recursos 
                necesarios para superar sus dificultades. Mi rol es acompañarte, 
                guiarte y brindarte las herramientas que necesitas para alcanzar 
                tus objetivos terapéuticos.
              </p>
              <p>
                Trabajo con adolescentes y adultos, ofreciendo un espacio seguro, 
                confidencial y libre de juicios donde podrás explorar tus emociones 
                y encontrar nuevas perspectivas.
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

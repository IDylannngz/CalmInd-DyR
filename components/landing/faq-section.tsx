"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

const faqs = [
  {
    question: "¿Cómo es la primera consulta?",
    answer: "La primera consulta es un espacio de conocimiento mutuo donde conversamos sobre el motivo de consulta, tu historia personal y establecemos los objetivos terapéuticos. No hay presión ni compromiso, es una oportunidad para que evalúes si te sientes cómodo/a con mi forma de trabajo.",
  },
  {
    question: "¿Cuánto dura cada sesión?",
    answer: "Las sesiones individuales tienen una duración de 50 minutos, mientras que las sesiones de pareja o familia duran 60 minutos. Este tiempo está diseñado para permitir un trabajo profundo sin generar fatiga.",
  },
  {
    question: "¿Con qué frecuencia son las sesiones?",
    answer: "Generalmente comenzamos con una frecuencia semanal, especialmente al inicio del tratamiento. A medida que avanzamos, podemos espaciar las sesiones según tu evolución y necesidades particulares.",
  },
  {
    question: "¿Las sesiones online son igual de efectivas?",
    answer: "Sí, numerosos estudios demuestran que la terapia online es tan efectiva como la presencial para la mayoría de los motivos de consulta. Lo importante es contar con un espacio privado, buena conexión a internet y disposición para el trabajo terapéutico.",
  },
  {
    question: "¿Cuánto tiempo dura un tratamiento?",
    answer: "La duración del tratamiento varía según cada persona y motivo de consulta. Algunos objetivos pueden alcanzarse en pocas sesiones, mientras que otros procesos más profundos pueden requerir más tiempo. Siempre trabajamos con objetivos claros y evaluamos el progreso regularmente.",
  },
  {
    question: "¿Qué métodos de pago aceptan?",
    answer: "Aceptamos efectivo, transferencia bancaria, y tarjetas de débito/crédito. También trabajamos con algunas obras sociales y prepagas. Consulta por tu cobertura al momento de reservar tu turno.",
  },
  {
    question: "¿Puedo cancelar o reprogramar mi turno?",
    answer: "Sí, puedes cancelar o reprogramar tu turno con un mínimo de 24 horas de anticipación sin cargo. Las cancelaciones con menos de 24 horas pueden tener un cargo parcial según las políticas del consultorio.",
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Column - Header */}
          <div>
            <span className="text-sm font-medium text-primary uppercase tracking-wider">
              Preguntas Frecuentes
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium text-foreground mt-3 mb-6 text-balance">
              Resolvemos tus dudas
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Entendemos que dar el primer paso puede generar muchas preguntas. 
              Aquí respondemos las consultas más comunes. Si tienes alguna otra 
              duda, no dudes en contactarme.
            </p>
            <div className="p-6 bg-primary/5 rounded-xl border border-primary/20">
              <p className="font-medium text-foreground mb-2">
                ¿No encontrás tu respuesta?
              </p>
              <p className="text-sm text-muted-foreground">
                Escribime por WhatsApp o email y con gusto te respondo todas tus dudas 
                antes de tu primera consulta.
              </p>
            </div>
          </div>

          {/* Right Column - Accordion */}
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-border rounded-lg overflow-hidden bg-card"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-muted/50 transition-colors"
                  aria-expanded={openIndex === index}
                >
                  <span className="font-medium text-foreground pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={cn(
                      "w-5 h-5 text-muted-foreground shrink-0 transition-transform duration-200",
                      openIndex === index && "rotate-180"
                    )}
                  />
                </button>
                <div
                  className={cn(
                    "overflow-hidden transition-all duration-300",
                    openIndex === index ? "max-h-96" : "max-h-0"
                  )}
                >
                  <p className="px-5 pb-5 text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

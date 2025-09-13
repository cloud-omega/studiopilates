import { Card, CardContent } from "@/components/ui/card"
import { Zap, Heart, Shield, Smile, Target, Sparkles } from "lucide-react"

const benefits = [
  {
    icon: Zap,
    title: "Fortalecimento Muscular",
    description: "Desenvolva força e resistência muscular de forma equilibrada e segura.",
  },
  {
    icon: Heart,
    title: "Melhora da Postura",
    description: "Corrija desequilíbrios posturais e alivie dores nas costas.",
  },
  {
    icon: Shield,
    title: "Flexibilidade",
    description: "Aumente sua amplitude de movimento e previna lesões.",
  },
  {
    icon: Smile,
    title: "Bem-estar Mental",
    description: "Reduza o estresse e melhore sua qualidade de vida.",
  },
  {
    icon: Target,
    title: "Coordenação",
    description: "Desenvolva melhor controle corporal e consciência do movimento.",
  },
  {
    icon: Sparkles,
    title: "Energia Renovada",
    description: "Sinta-se mais disposto e energizado no seu dia a dia.",
  },
]

export function BenefitsSection() {
  return (
    <section id="beneficios" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-balance mb-6">
            Benefícios do
            <span className="text-primary"> Pilates</span>
          </h2>
          <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto leading-relaxed">
            Descubra como o Pilates pode transformar sua vida, proporcionando benefícios físicos e mentais que você
            sentirá desde a primeira aula.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/20"
            >
              <CardContent className="p-8">
                <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <benefit.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-balance">{benefit.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-pretty">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 bg-muted rounded-2xl p-8 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl lg:text-3xl font-bold mb-4 text-balance">Aulas Personalizadas para Você</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed text-pretty">
                Nossos instrutores qualificados adaptam cada exercício às suas necessidades específicas, garantindo
                resultados efetivos e seguros.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <div className="bg-primary/20 w-6 h-6 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                  </div>
                  <span>Avaliação postural completa</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="bg-primary/20 w-6 h-6 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                  </div>
                  <span>Programa de exercícios individualizado</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="bg-primary/20 w-6 h-6 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                  </div>
                  <span>Acompanhamento contínuo da evolução</span>
                </li>
              </ul>
            </div>
            <div className="aspect-video rounded-xl overflow-hidden bg-background">
              <img
                src="/pilates-instructor-helping-student-with-personaliz.jpg"
                alt="Instrutor de Pilates auxiliando aluno"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

import { Card, CardContent } from "@/components/ui/card"
import { Zap, Heart, Shield, Smile, Target, Sparkles, TrendingUp, Clock } from "lucide-react"

const benefits = [
  {
    icon: Zap,
    title: "Transforme seu Corpo",
    description:
      "Resultados visíveis já nas primeiras semanas com fortalecimento muscular.",
  },
  {
    icon: Heart,
    title: "Corrija sua postura",
    description: "Livre-se das dores crônicas que limitam seu dia a dia.",
  },
  {
    icon: TrendingUp,
    title: "Aumente sua Energia",
    description: "Sinta-se mais disposto, produtivo e com energia renovada para todas as atividades.",
  },
  {
    icon: Shield,
    title: "Previna Lesões e Fortaleça Articulações",
    description: "Desenvolva estabilidade e mobilidade que protegem seu corpo de lesões futuras.",
  },
  {
    icon: Smile,
    title: "Reduza Ansiedade e Estresse",
    description: "Encontre equilíbrio mental através da conexão corpo-mente do Pilates.",
  },
  {
    icon: Target,
    title: "Coordenação",
    description: "Desenvolva melhor controle corporal e consciência do movimento.",
  },
]

export function BenefitsSection() {
  return (
    <section id="beneficios" className="py-20 bg-gradient-to-br from-background via-muted/20 to-accent/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-6 py-3 rounded-full text-sm font-semibold mb-6">
            <Sparkles className="h-4 w-4" />
            Começe hoje a sua transformação
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold text-balance mb-6">
            Por que o Pilates vai
            <span className="text-primary block"> Mudar sua Vida?</span>
          </h2>
          <p className="text-xl text-muted-foreground text-pretty max-w-4xl mx-auto leading-relaxed">
            O Pilates já transformou a vida varias pessoas.
            Descubra os benefícios comprovados que você vai sentir desde a primeira aula.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <Card
              key={index}
              className={`group hover:shadow-2xl transition-all duration-500 border-border/50 hover:border-primary/30 hover:-translate-y-2 ${
                index < 3 ? "lg:scale-105" : ""
              }`}
            >
              <CardContent className="p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-gradient-to-bl from-primary/10 to-transparent w-32 h-32 rounded-bl-full"></div>

                <div className="bg-gradient-to-br from-primary to-accent w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <benefit.icon className="h-8 w-8 text-white" />
                </div>

                <div className="inline-block bg-primary/90 text-white px-3 py-1 rounded-full text-xs font-bold mb-3">
                  {benefit.highlight}
                </div>

                <h3 className="text-xl font-bold mb-4 text-balance group-hover:text-primary transition-colors">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-pretty">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-gradient-to-r from-primary to-accent rounded-3xl p-8 lg:p-16 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-black/30 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                  <Heart className="h-4 w-4" />
                  Método Comprovado
                </div>

                <h3 className="text-3xl lg:text-4xl font-bold mb-6 text-balance">
                  Sua Transformação Começa com uma Avaliação Completa
                </h3>

                <p className="text-xl mb-8 leading-relaxed text-pretty">
                  Não fazemos aulas genéricas. Cada exercício é pensado especificamente para VOCÊ, baseado em uma
                  avaliação detalhada do seu corpo e objetivos.
                </p>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-white/20 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Target className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-2">Análise Postural</h4>
                      <p className="text-sm">Identificamos desequilíbrios invisíveis</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-white/20 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Zap className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-2">Programa Personalizado</h4>
                      <p className="text-sm">Exercícios únicos para seus objetivos</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-white/20 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-2">Evolução Monitorada</h4>
                      <p className="text-sm">Acompanhamento mensal dos resultados</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-white/20 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Heart className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-2">Suporte Total</h4>
                      <p className="text-sm">Orientação dentro e fora do estúdio</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-white/10 backdrop-blur-sm">
                  <img
                    src="/pilates-instructor-helping-student-with-personaliz.jpeg"
                    alt="Avaliação personalizada no Pilates Magleides"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="absolute -bottom-6 -right-6 bg-white text-primary p-6 rounded-2xl shadow-2xl">
                  <div className="text-center">
                    <p className="text-3xl font-bold">100%</p>
                    <p className="text-sm font-semibold">Personalizado</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}


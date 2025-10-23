"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Heart, Zap, Users } from "lucide-react"

export function HeroSection() {
  return (
    <section id="inicio" className="relative py-20 lg:py-32 bg-gradient-to-br from-background to-muted">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold text-balance leading-tight">
                Transforme seu
                <span className="text-primary block">CORPO e MENTE</span>
                com o Pilates
              </h1>
              <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
                No Estúdio Pilates Magleides, oferecemos um ambiente acolhedor e profissional para você descobrir os
                benefícios do Pilates para sua saúde física e mental.
		Localizado no centro de Duque de Caxias, próximo da igreja de Santo Antônio, com fácil acesso e ambiente preparado para seu momento Pilates.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              {/* Alterando botão para redirecionar para WhatsApp */}
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-lg px-8"
                onClick={() =>
                  window.open(
                    "https://wa.me/5521974762687?text=Olá! Gostaria de agendar uma aula experimental de Pilates.",
                    "_blank",
                  )
                }
              >
                Agende sua Aula Experimental
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Heart className="h-6 w-6 text-primary" />
                </div>
                <p className="text-sm font-medium">Saúde</p>
              </div>
              <div className="text-center">
                <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Zap className="h-6 w-6 text-primary" >TotalPass</Zap>
                </div>
                <p className="text-sm font-medium">Energia</p>
              </div>
              <div className="text-center">
                <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <p className="text-sm font-medium">Comunidade</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden bg-muted">
              <img
                src="/modern-pilates-studio-with-equipment-and-natural-l.jpeg"
                alt="Estúdio Pilates Magleides - Ambiente moderno e acolhedor"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-xl shadow-lg border">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-full">
                  <Heart className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">*</p>
                  <p className="text-sm text-muted-foreground">Venha conhecer nosso espaço!</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

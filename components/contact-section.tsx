"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Clock } from "lucide-react"

export function ContactSection() {
  return (
    <section id="contato" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-balance mb-6">
            Entre em
            <span className="text-primary"> Contato</span>
          </h2>
          <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto leading-relaxed">
            Estamos prontos para ajudar você a começar sua jornada no Pilates. Entre em contato conosco pelo WhatsApp e
            agende sua aula experimental.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Localização */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <MapPin className="h-6 w-6 text-primary" />
                  Localização
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Rua Nunes Alves, 56, Sala 201
                  <br />
                  Duque de Caxias - RJ
                </p>
                <div className="aspect-video rounded-lg overflow-hidden bg-muted">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3678.447073980648!2d-43.31264092491567!3d-22.78589227934034!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x997ba98d6fa283%3A0xf68bb5bcf50794cf!2sPilates%20Magleides!5e0!3m2!1spt-BR!2sbr!4v1757875603666!5m2!1spt-BR!2sbr"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Studio Pilates Magleides"
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Clock className="h-6 w-6 text-primary" />
                  Horário de Funcionamento
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-muted">
                    <span className="font-medium">Segunda-feira</span>
                    <span className="text-primary font-semibold">16:00 - 20:00</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-muted">
                    <span className="font-medium">Terça-feira</span>
                    <span className="text-primary font-semibold">07:00 - 12:00</span>
                    <span className="text-primary font-semibold">16:00 - 20:00</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-muted">
                    <span className="font-medium">Quarta-feira</span>
                    <span className="text-primary font-semibold">16:00 - 20:00</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-muted">
                    <span className="font-medium">Quinta-feira</span>
                    <span className="text-primary font-semibold">07:00 - 12:00</span>
                    <span className="text-primary font-semibold">16:00 - 20:00</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-muted">
                    <span className="font-medium">Sexta-feira</span>
                    <span className="text-primary font-semibold">16:00 - 20:00</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-muted">
                    <span className="font-medium">Sábado</span>
                    <span className="text-muted-foreground">Fechado</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="font-medium">Domingo</span>
                    <span className="text-muted-foreground">Fechado</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}


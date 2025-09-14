"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MessageCircle, X } from "lucide-react"

export function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false)

  const whatsappNumber = "5521974762687"
  const whatsappMessage = "Olá! Gostaria de saber mais sobre as aulas de Pilates e agendar minha aula experimental."
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        {isOpen && (
          <Card className="mb-4 w-80 bg-white shadow-2xl border-green-200 animate-in slide-in-from-bottom-2">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 rounded-full w-12 h-12 flex items-center justify-center">
                    <MessageCircle className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">Pilates Magleides</h3>
                    <p className="text-sm text-gray-500">Online agora</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)} className="h-8 w-8 p-0">
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <p className="text-gray-600 mb-4 text-sm">
                Olá! 👋 Como posso ajudar você hoje? Agende sua aula experimental de Pilates!
              </p>

              <Button
                asChild
                className="w-full bg-green-600 hover:bg-green-700 text-white"
                onClick={() => setIsOpen(false)}
              >
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Conversar no WhatsApp
                </a>
              </Button>
            </CardContent>
          </Card>
        )}

        <Button
          onClick={() => setIsOpen(!isOpen)}
          className="bg-green-600 hover:bg-green-700 text-white rounded-full w-14 h-14 shadow-2xl hover:scale-110 transition-all duration-200"
          size="lg"
        >
          {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
        </Button>
      </div>
    </>
  )
}


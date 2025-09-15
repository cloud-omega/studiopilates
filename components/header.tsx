"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 w-full border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-primary">Pilates Magleides</h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#inicio" className="text-foreground hover:text-primary transition-colors">
              Início
            </a>
            <a href="#beneficios" className="text-foreground hover:text-primary transition-colors">
              Benefícios
            </a>
            <a href="#galeria" className="text-foreground hover:text-primary transition-colors">
              Galeria
            </a>
            <a href="#contato" className="text-foreground hover:text-primary transition-colors">
              Contato
            </a>
                <Button variant="ghost" className="w-full bg-primary hover:bg-primary/90"
                onClick={() =>
                  window.open(
                    "https://wa.me/5521974762687?text=Olá! Gostaria de agendar uma aula experimental de Pilates.",
                    "_blank",
                  )
                }
                >Agende aqui!</Button>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
                <Button variant="ghost" className="w-full bg-primary hover:bg-primary/90"
                onClick={() =>
                  window.open(
                    "https://wa.me/5521974762687?text=Olá! Gostaria de agendar uma aula experimental de Pilates.",
                    "_blank",
                  )
                }
                >Agende aqui!</Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-card rounded-lg mt-2">
              <a href="#inicio" className="block px-3 py-2 text-foreground hover:text-primary">
                Início
              </a>
              <a href="#beneficios" className="block px-3 py-2 text-foreground hover:text-primary">
                Benefícios
              </a>
              <a href="#galeria" className="block px-3 py-2 text-foreground hover:text-primary">
                Galeria
              </a>
              <a href="#contato" className="block px-3 py-2 text-foreground hover:text-primary">
                Contato
              </a>
              <div className="px-3 py-2">
                <Button className="w-full bg-primary hover:bg-primary/90"
                onClick={() =>
                  window.open(
                    "https://wa.me/5521974762687?text=Olá! Gostaria de agendar uma aula experimental de Pilates.",
                    "_blank",
                  )
                }
                >Agende aqui!</Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

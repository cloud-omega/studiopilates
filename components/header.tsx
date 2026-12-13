"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"

const links = [
  { href: "#studio", label: "O studio" },
  { href: "#horarios", label: "Horários" },
  { href: "#instagram", label: "Instagram" },
  { href: "#parceiros", label: "Parceiros" },
  { href: "#contato", label: "Contato" },
]

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="header-inner site-container">
        <a className="brand" href="#inicio" aria-label="Studio Pilates Magleides — início">
          <span className="brand-mark" aria-hidden="true">M</span>
          <span className="brand-name">Studio Pilates <strong>Magleides</strong></span>
        </a>
        <nav className="desktop-nav" aria-label="Navegação principal">
          {links.map((link) => (
            <a key={link.href} href={link.href}>{link.label}</a>
          ))}
        </nav>
        <a className="button button-small button-primary header-cta" href="https://wa.me/5521974762687" target="_blank" rel="noopener noreferrer">
          Fale conosco
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      {isMenuOpen && (
        <nav id="mobile-navigation" className="mobile-nav site-container" aria-label="Navegação mobile">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setIsMenuOpen(false)}>{link.label}</a>
          ))}
          <a className="button button-primary" href="https://wa.me/5521974762687" target="_blank" rel="noopener noreferrer">
            Conversar pelo WhatsApp
          </a>
        </nav>
      )}
    </header>
  )
}

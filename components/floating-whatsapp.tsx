import { MessageCircle } from "lucide-react"

export function FloatingWhatsApp() {
  return (
    <a
      className="floating-whatsapp"
      href="https://wa.me/5521974762687"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Iniciar conversa com o Studio Pilates Magleides pelo WhatsApp"
    >
      <MessageCircle size={21} aria-hidden="true" />
      <span>Fale pelo WhatsApp</span>
    </a>
  )
}

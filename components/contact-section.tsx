import { ArrowUpRight, Instagram, MapPin, MessageCircle, Phone } from "lucide-react"

export function ContactSection() {
  return (
    <section id="contato" className="contact-section">
      <div className="site-container contact-layout">
        <div className="contact-copy">
          <p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> Vamos conversar?</p>
          <h2>Seu próximo passo<br />começa com uma conversa.</h2>
          <p>Fale com o studio para tirar dúvidas e confirmar a disponibilidade de vagas e horários.</p>
          <a className="button button-light" href="https://wa.me/5521974762687" target="_blank" rel="noopener noreferrer">
            <MessageCircle size={18} aria-hidden="true" /> Iniciar conversa no WhatsApp <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
        <div className="contact-details">
          <div className="contact-detail">
            <span className="contact-icon"><MapPin size={19} aria-hidden="true" /></span>
            <div><h3>Endereço</h3><p>Rua Nunes Alves, 56, sala 201<br />Centro, Duque de Caxias, RJ</p>
              <a href="https://www.google.com/maps/search/?api=1&query=Rua+Nunes+Alves%2C+56%2C+sala+201%2C+Centro%2C+Duque+de+Caxias%2C+RJ" target="_blank" rel="noopener noreferrer">Abrir no mapa <ArrowUpRight size={14} aria-hidden="true" /></a>
            </div>
          </div>
          <div className="contact-detail">
            <span className="contact-icon"><Phone size={19} aria-hidden="true" /></span>
            <div><h3>WhatsApp</h3><a href="https://wa.me/5521974762687" target="_blank" rel="noopener noreferrer">(21) 97476-2687</a></div>
          </div>
          <div className="contact-detail">
            <span className="contact-icon"><Instagram size={19} aria-hidden="true" /></span>
            <div><h3>Instagram</h3><a href="https://www.instagram.com/studiopilatesmagleides/" target="_blank" rel="noopener noreferrer">@studiopilatesmagleides</a></div>
          </div>
        </div>
      </div>
    </section>
  )
}

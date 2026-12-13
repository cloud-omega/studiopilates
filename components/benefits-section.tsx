import { MapPin, MessageCircle, Move3d, Network } from "lucide-react"

const differentiators = [
  {
    icon: Move3d,
    title: "Prática de Pilates",
    description: "Um espaço para incluir o movimento e o Pilates na sua rotina.",
  },
  {
    icon: MapPin,
    title: "No Centro de Caxias",
    description: "Estamos na Rua Nunes Alves, no Centro de Duque de Caxias.",
  },
  {
    icon: MessageCircle,
    title: "Contato direto",
    description: "Converse conosco pelo WhatsApp para tirar dúvidas e consultar horários.",
  },
  {
    icon: Network,
    title: "Plataformas parceiras",
    description: "Consulte as informações do studio também no Wellhub e no TotalPass.",
  },
]

export function BenefitsSection() {
  return (
    <section id="studio" className="section studio-section">
      <div className="site-container">
        <div className="section-heading">
          <p className="eyebrow"><span className="eyebrow-line" /> Sobre o studio</p>
          <h2>Um lugar para se reconectar<br /><span>com o movimento.</span></h2>
          <p className="section-intro">
            O Studio Pilates Magleides convida você a conhecer a prática de Pilates em um ambiente acolhedor.
            Estamos no Centro de Duque de Caxias e será um prazer conversar sobre as aulas.
          </p>
        </div>
        <div className="feature-grid">
          {differentiators.map(({ icon: Icon, title, description }, index) => (
            <article className="feature-card" key={title}>
              <span className="feature-number">0{index + 1}</span>
              <span className="feature-icon"><Icon size={21} strokeWidth={1.7} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

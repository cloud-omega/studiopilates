import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react"

export function HeroSection() {
  return (
    <section id="inicio" className="hero">
      <div className="hero-grid site-container">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> Pilates no Centro de Duque de Caxias</p>
          <h1>Seu corpo em movimento.<br /><span>Sua vida em equilíbrio.</span></h1>
          <p className="hero-description">
            Um espaço dedicado à prática de Pilates, com um ambiente acolhedor no coração de Duque de Caxias.
            Venha conhecer o Studio Pilates Magleides.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="https://wa.me/5521974762687?text=Ol%C3%A1%21%20Gostaria%20de%20conhecer%20os%20hor%C3%A1rios%20do%20Studio%20Pilates%20Magleides." target="_blank" rel="noopener noreferrer">
              Agendar uma conversa <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a className="button button-secondary" href="https://www.instagram.com/studiopilatesmagleides/" target="_blank" rel="noopener noreferrer">
              Conhecer o Instagram
            </a>
          </div>
          <p className="hero-location"><MapPin size={16} aria-hidden="true" /> Rua Nunes Alves, 56, sala 201</p>
        </div>
        <div className="hero-art" aria-label="Composição gráfica abstrata em tons de azul, representando equilíbrio e movimento" role="img">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-disc"><span>movimento<br />com presença</span></div>
          <span className="art-dot dot-one" />
          <span className="art-dot dot-two" />
          <div className="art-note"><span className="art-note-mark">M</span><span>Studio Pilates<br /><strong>Magleides</strong></span></div>
        </div>
      </div>
      <a className="scroll-cue site-container" href="#studio"><ArrowDown size={16} aria-hidden="true" /> Conheça o studio</a>
    </section>
  )
}

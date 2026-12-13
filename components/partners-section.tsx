import { ArrowUpRight, Check } from "lucide-react"

const partners = [
  {
    name: "Wellhub",
    description: "Consulte a página do Studio Pilates Magleides na plataforma Wellhub.",
    url: "https://wellhub.com/pt-br/search/partners/pilates-magleides-centro/",
    mark: "W",
  },
  {
    name: "TotalPass",
    description: "Veja as informações do studio diretamente no TotalPass.",
    url: "https://totalpass.com/br/academias/pilates-magleides/",
    mark: "T",
  },
]

export function PartnersSection() {
  return (
    <section id="parceiros" className="section partners-section">
      <div className="site-container">
        <div className="partners-intro">
          <div className="section-heading">
            <p className="eyebrow"><span className="eyebrow-line" /> Presença nas plataformas</p>
            <h2>Encontre o studio<br /><span>nas plataformas parceiras.</span></h2>
          </div>
          <p className="section-intro">Consulte disponibilidade, condições e demais informações diretamente nas plataformas.</p>
        </div>
        <div className="partner-grid">
          {partners.map((partner) => (
            <a className="partner-card" href={partner.url} target="_blank" rel="noopener noreferrer" key={partner.name}>
              <span className="partner-mark" aria-hidden="true">{partner.mark}</span>
              <span className="partner-copy"><strong>{partner.name}</strong><span>{partner.description}</span></span>
              <span className="partner-link"><Check size={15} aria-hidden="true" /> Acessar <ArrowUpRight size={16} aria-hidden="true" /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

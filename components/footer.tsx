import { Instagram, MapPin, MessageCircle } from "lucide-react"

const footerLinks = [
  { href: "https://www.instagram.com/studiopilatesmagleides/", label: "Instagram" },
  { href: "https://wellhub.com/pt-br/search/partners/pilates-magleides-centro/", label: "Wellhub" },
  { href: "https://totalpass.com/br/academias/pilates-magleides/", label: "TotalPass" },
]

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-main">
          <div>
            <a className="brand footer-brand" href="#inicio">
              <span className="brand-mark" aria-hidden="true">M</span>
              <span className="brand-name">Studio Pilates <strong>Magleides</strong></span>
            </a>
            <p className="footer-address"><MapPin size={15} aria-hidden="true" /> Rua Nunes Alves, 56, sala 201<br /><span>Centro, Duque de Caxias, RJ</span></p>
          </div>
          <div className="footer-links">
            <a href="https://wa.me/5521974762687" target="_blank" rel="noopener noreferrer"><MessageCircle size={16} aria-hidden="true" /> WhatsApp</a>
            {footerLinks.map((link) => <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">{link.label === "Instagram" && <Instagram size={16} aria-hidden="true" />}{link.label}</a>)}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Studio Pilates Magleides. Todos os direitos reservados.</span>
          <a href="#inicio">Voltar ao início ↑</a>
        </div>
      </div>
    </footer>
  )
}

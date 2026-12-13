import { ArrowUpRight, Instagram } from "lucide-react"

const posts = [
  { kind: "Publicação", url: "https://www.instagram.com/p/DemlT3-ncSM/", title: "Veja a publicação no Instagram" },
  { kind: "Reel", url: "https://www.instagram.com/reel/Dg2sVKGuV6Q/", title: "Assista ao reel no Instagram" },
]

export function SocialMediaGallery() {
  return (
    <section id="instagram" className="section instagram-section">
      <div className="site-container">
        <div className="section-heading centered-heading">
          <p className="eyebrow"><span className="eyebrow-line" /> Acompanhe de perto</p>
          <h2>Um pouco do nosso<br /><span>Instagram.</span></h2>
          <p className="section-intro">
            Confira conteúdos publicados pelo Studio Pilates Magleides. Se o conteúdo incorporado não carregar,
            acesse diretamente pelo Instagram.
          </p>
        </div>
        <div className="instagram-grid">
          {posts.map((post) => (
            <article className="instagram-card" key={post.url}>
              <div className="instagram-embed">
                <iframe
                  src={`${post.url.replace(/\/$/, "")}/embed`}
                  title={`${post.kind} do Studio Pilates Magleides no Instagram`}
                  loading="lazy"
                  allow="encrypted-media"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
              <div className="instagram-card-footer">
                <span><Instagram size={16} aria-hidden="true" /> {post.kind} do Instagram</span>
                <a href={post.url} target="_blank" rel="noopener noreferrer" aria-label={`${post.title}, abre em nova aba`}>
                  Abrir publicação <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="instagram-follow">
          <a className="button button-secondary" href="https://www.instagram.com/studiopilatesmagleides/" target="_blank" rel="noopener noreferrer">
            <Instagram size={18} aria-hidden="true" /> Visitar perfil do studio
          </a>
        </div>
      </div>
    </section>
  )
}

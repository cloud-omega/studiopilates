import { Instagram, Phone, Mail, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-muted py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-primary mb-4">Pilates Magleides</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Transformando vidas através do Pilates com profissionalismo, cuidado e dedicação em Duque de Caxias.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/pilatesmagleides"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary/10 p-2 rounded-full hover:bg-primary/20 transition-colors"
              >
                <Instagram className="h-5 w-5 text-primary" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contato</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">(21) 97476-2687 </span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">contato@pilatesmagleides.com.br</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-primary mt-1" />
                <span className="text-muted-foreground">
                  Rua Nunes Alves, 56, Sala 201
                  <br />
                  Duque de Caxias - RJ
                </span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Horários</h4>
            <div className="space-y-2 text-muted-foreground">
              <div className="flex justify-between">
                <span>Segunda a Sexta:</span>
                <span>06:00 - 21:00</span>
              </div>
              <div className="flex justify-between">
                <span>Sábado:</span>
                <span>07:00 - 17:00</span>
              </div>
              <div className="flex justify-between">
                <span>Domingo:</span>
                <span>08:00 - 14:00</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-muted-foreground">© 2024 Pilates Magleides. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}

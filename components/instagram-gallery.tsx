"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Instagram, ExternalLink, Facebook } from "lucide-react"

const mockPosts = [
  {
    id: "1",
    media_url: "/pilates-class-in-action.jpeg",
    caption: "Espaço acolhedor! 💪 #pilates #saude #bemestar",
  },
  {
    id: "2",
    media_url: "/pilates-studio-equipment.jpeg",
    caption: "Nosso estúdio equipado com os melhores aparelhos ✨",
  },
  {
    id: "3",
    media_url: "/pilates-group-class.jpeg",
    caption: "Turma unida em busca do bem-estar! 👥",
  },
]

export function SocialMediaGallery() {
  return (
    <section id="galeria" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="flex gap-2">
              <Instagram className="h-8 w-8 text-primary" />
              <Facebook className="h-8 w-8 text-primary" />
            </div>
            <h2 className="text-3xl lg:text-5xl font-bold text-balance">
              Nossas
              <span className="text-primary"> Redes Sociais</span>
            </h2>
          </div>
          <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto leading-relaxed">
            Acompanhe nosso dia a dia, veja os resultados dos nossos alunos e inspire-se com conteúdos sobre saúde e
            bem-estar.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {mockPosts.map((post) => (
            <Card key={post.id} className="group overflow-hidden hover:shadow-lg transition-all duration-300">
              <CardContent className="p-0">
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={post.media_url || "/placeholder.svg"}
                    alt={post.caption || "Post das Redes Sociais"}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                    <Button
                      size="icon"
                      variant="secondary"
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      onClick={() => window.open("https://instagram.com/studiopilatesmagleides", "_blank")}
                    >
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                {post.caption && (
                  <div className="p-4">
                    <p className="text-sm text-muted-foreground line-clamp-2">{post.caption}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            variant="outline"
            size="lg"
            onClick={() => window.open("https://instagram.com/studiopilatesmagleides", "_blank")}
            className="gap-2"
          >
            <Instagram className="h-5 w-5" />
            Siga-nos no Instagram
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => window.open("https://www.facebook.com/profile.php?id=61577958371976", "_blank")}
            className="gap-2"
          >
            <Facebook className="h-5 w-5" />
            Curta nossa Página
          </Button>
        </div>
      </div>
    </section>
  )
}

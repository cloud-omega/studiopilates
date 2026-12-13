import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { BenefitsSection } from "@/components/benefits-section"
import { ScheduleSection } from "@/components/schedule-section"
import { SocialMediaGallery } from "@/components/instagram-gallery"
import { PartnersSection } from "@/components/partners-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { FloatingWhatsApp } from "@/components/floating-whatsapp"

const studioStructuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Studio Pilates Magleides",
  telephone: "+55 21 97476-2687",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rua Nunes Alves, 56, sala 201",
    addressLocality: "Duque de Caxias",
    addressRegion: "RJ",
    addressCountry: "BR",
  },
  sameAs: ["https://www.instagram.com/studiopilatesmagleides/"],
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(studioStructuredData).replace(/</g, "\\u003c"),
        }}
      />
      <Header />
      <main>
        <HeroSection />
        <BenefitsSection />
        <ScheduleSection />
        <SocialMediaGallery />
        <PartnersSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}


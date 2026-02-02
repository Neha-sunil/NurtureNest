import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/home/hero-section"
import { QuickLinks } from "@/components/home/quick-links"
import { FeaturesOverview } from "@/components/home/features-overview"
import { Testimonials } from "@/components/home/testimonials"
import { EmergencyHelpline } from "@/components/home/emergency-helpline"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <QuickLinks />
        <FeaturesOverview />
        <Testimonials />
        <EmergencyHelpline />
      </main>
      <Footer />
    </div>
  )
}

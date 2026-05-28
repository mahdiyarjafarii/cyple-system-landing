import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ProblemSection } from "@/components/problem-section"
import { SolutionSection } from "@/components/solution-section"
import { AISection } from "@/components/ai-section"
import { CapabilitiesSection } from "@/components/capabilities-section"
import { ProjectsSection } from "@/components/projects-section"
import { IndustriesSection } from "@/components/industries-section"
import { ValueSection } from "@/components/value-section"
import { DifferentiationSection } from "@/components/differentiation-section"
import { VisionSection } from "@/components/vision-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <AISection />
      <CapabilitiesSection />
      <ProjectsSection />
      <IndustriesSection />
      <ValueSection />
      <DifferentiationSection />
      <VisionSection />
      <CTASection />
      <Footer />
    </main>
  )
}

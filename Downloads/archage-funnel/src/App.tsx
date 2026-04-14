import { Navbar } from "@/components/landing/Navbar"
import { HeroSection } from "@/components/landing/HeroSection"
import { EmotionalHookSection } from "@/components/landing/EmotionalHookSection"
import { ProblemSection } from "@/components/landing/ProblemSection"
import { SolutionSection } from "@/components/landing/SolutionSection"
import { ConstructionShowcase } from "@/components/landing/ConstructionShowcase"
import { LifestyleSection } from "@/components/landing/LifestyleSection"
import { ProjectHighlightsSection } from "@/components/landing/ProjectHighlightsSection"
import { InvestmentSection } from "@/components/landing/InvestmentSection"
import { ProcessSection } from "@/components/landing/ProcessSection"
import { TrustSection } from "@/components/landing/TrustSection"
import { FinalCTASection } from "@/components/landing/FinalCTASection"
import { Footer } from "@/components/landing/Footer"

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <EmotionalHookSection />
      <ProblemSection />
      <SolutionSection />
      <ConstructionShowcase />
      <LifestyleSection />
      <ProjectHighlightsSection />
      <InvestmentSection />
      <ProcessSection />
      <TrustSection />
      <FinalCTASection />
      <Footer />
    </div>
  )
}

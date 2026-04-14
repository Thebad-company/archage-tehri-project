import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChevronDown, MapPin } from "lucide-react"
import { LeadFormDialog } from "./LeadFormDialog"

export function HeroSection() {
  const [formOpen, setFormOpen] = useState(false)

  return (
    <>
      <section
        id="hero"
        className="relative flex min-h-screen items-end overflow-hidden"
        style={{
          backgroundImage: "url('/hero-bg.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />

        <div className="relative z-10 w-full pb-20 pt-40">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <Badge className="mb-5 border-white/20 bg-white/10 text-white backdrop-blur-sm">
                <MapPin className="mr-1 h-3 w-3" />
                Tehri, Uttarakhand
              </Badge>

              <h1 className="mb-5 text-4xl font-semibold leading-tight tracking-tight text-white text-balance sm:text-5xl lg:text-6xl">
                Escape the City.
                <br />
                <span className="text-[oklch(0.82_0.12_145)]">Own Your Mountain Home</span>
                <br />
                in Tehri.
              </h1>

              <p className="mb-8 max-w-lg text-lg leading-relaxed text-white/80">
                Archage handles everything — land, design, and construction — so you arrive to a home that's already yours. No contractors. No delays. No stress.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button
                  onClick={() => setFormOpen(true)}
                  size="lg"
                  className="h-12 bg-primary px-8 text-base text-primary-foreground shadow-lg hover:bg-primary/90"
                >
                  Get Project Brochure
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="h-12 border-white/30 bg-white/10 px-8 text-base text-white backdrop-blur-sm hover:bg-white/20"
                  onClick={() => document.getElementById("process")?.scrollIntoView({ behavior: "smooth" })}
                >
                  See How It Works
                </Button>
              </div>

              <div className="mt-10 flex items-center gap-6">
                {[
                  { value: "15+", label: "Homes Delivered" },
                  { value: "100%", label: "Turnkey" },
                  { value: "7 hrs", label: "From Delhi" },
                ].map(({ value, label }) => (
                  <div key={label} className="text-center">
                    <div className="text-xl font-semibold text-white">{value}</div>
                    <div className="text-xs text-white/60">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <a
          href="#emotional-hook"
          className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/60 transition-colors hover:text-white"
        >
          <ChevronDown className="h-7 w-7 animate-bounce" />
        </a>
      </section>

      <LeadFormDialog open={formOpen} onOpenChange={setFormOpen} source="hero" />
    </>
  )
}

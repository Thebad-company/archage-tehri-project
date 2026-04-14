import { useState } from "react"
import { Button } from "@/components/ui/button"
import { CircleCheck as CheckCircle, Search, Compass, HardHat, Key } from "lucide-react"
import { LeadFormDialog } from "./LeadFormDialog"

const services = [
  {
    icon: Search,
    title: "Land Acquisition",
    description: "We identify, vet, and acquire verified land with clear titles in prime Tehri locations. No legal surprises — ever.",
    points: ["Title verification & due diligence", "Local ownership compliance", "Registered deed management"],
  },
  {
    icon: Compass,
    title: "Architecture & Design",
    description: "Our team designs your home to breathe with the landscape — modern, eco-conscious, and built to last at altitude.",
    points: ["Site-specific design", "Vastu-compliant options", "3D renders before you commit"],
  },
  {
    icon: HardHat,
    title: "Construction Management",
    description: "We manage every team, every material, every milestone — so you don't have to leave Delhi a single extra time.",
    points: ["Weekly photo & video updates", "Single point of contact", "Fixed-scope contracts"],
  },
  {
    icon: Key,
    title: "Turnkey Delivery",
    description: "When we hand you the keys, your home is fully furnished, landscaped, and ready to walk into.",
    points: ["Fully furnished interiors", "Utilities connected", "Zero pending items"],
  },
]

export function SolutionSection() {
  const [formOpen, setFormOpen] = useState(false)

  return (
    <>
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-14 text-center">
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">
              The Archage approach
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground text-balance sm:text-4xl">
              One partner. End to end.
              <br />
              Zero compromise.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground">
              We've built the systems, the vendor relationships, and the local expertise so you can own a mountain home without it becoming a second job.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {services.map(({ icon: Icon, title, description, points }) => (
              <div
                key={title}
                className="rounded-2xl border border-border bg-card p-7 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-secondary">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">{title}</h3>
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{description}</p>
                <ul className="flex flex-col gap-2">
                  {points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm text-foreground/80">
                      <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-2xl bg-primary p-8 text-center">
            <h3 className="mb-2 text-2xl font-semibold text-primary-foreground">
              "Own a mountain home in Tehri — without managing anything."
            </h3>
            <p className="mb-6 text-primary-foreground/80">
              That's not a tagline. It's a guarantee we deliver on, project after project.
            </p>
            <Button
              onClick={() => setFormOpen(true)}
              className="border border-primary-foreground/30 bg-primary-foreground text-primary shadow-lg hover:bg-primary-foreground/90"
              size="lg"
            >
              Start Your Journey
            </Button>
          </div>
        </div>
      </section>

      <LeadFormDialog open={formOpen} onOpenChange={setFormOpen} source="solution" />
    </>
  )
}

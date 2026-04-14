import { useState } from "react"
import { Button } from "@/components/ui/button"
import { MessageSquare, LayoutDashboard, HardHat, PhoneIncoming as HomeIcon } from "lucide-react"
import { LeadFormDialog } from "./LeadFormDialog"

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Free Consultation",
    description: "Tell us your vision — the lifestyle you want, the budget you have, and the timeline that works. We listen first.",
    duration: "Week 1",
  },
  {
    number: "02",
    icon: LayoutDashboard,
    title: "Choose Your Design",
    description: "Browse our curated catalog of mountain home designs or let us create something bespoke. You approve every detail before ground breaks.",
    duration: "Week 2–4",
  },
  {
    number: "03",
    icon: HardHat,
    title: "We Build",
    description: "Our on-ground team handles land acquisition, permits, materials, and construction. You receive weekly updates — that's it.",
    duration: "Months 2–18",
  },
  {
    number: "04",
    icon: HomeIcon,
    title: "You Own It",
    description: "We hand you the keys to a fully finished, furnished home. You just walk in, breathe deep, and pour a cup of chai.",
    duration: "Month 18",
  },
]

export function ProcessSection() {
  const [formOpen, setFormOpen] = useState(false)

  return (
    <>
      <section id="process" className="py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-14 text-center">
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">
              How it works
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground text-balance sm:text-4xl">
              Four steps between you
              <br />
              and your mountain home
            </h2>
          </div>

          <div className="relative">
            <div className="absolute left-8 top-0 hidden h-full w-px bg-gradient-to-b from-transparent via-border to-transparent md:block lg:left-1/2" />

            <div className="flex flex-col gap-8">
              {steps.map((step, index) => {
                const Icon = step.icon
                const isEven = index % 2 === 0

                return (
                  <div
                    key={step.number}
                    className={`relative flex gap-6 md:items-center md:gap-12 ${
                      isEven ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    <div className={`hidden w-full md:flex ${isEven ? "justify-end" : "justify-start"} md:w-1/2`}>
                      <div className={`max-w-sm rounded-2xl border border-border bg-card p-7 shadow-sm ${isEven ? "text-right" : "text-left"}`}>
                        <div className={`mb-3 flex ${isEven ? "justify-end" : "justify-start"}`}>
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary">
                            <Icon className="h-5 w-5 text-primary" />
                          </div>
                        </div>
                        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{step.duration}</p>
                        <h3 className="mt-1 text-lg font-semibold text-foreground">{step.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                      </div>
                    </div>

                    <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-4 border-background bg-primary shadow-lg md:absolute md:left-1/2 md:-translate-x-1/2">
                      <span className="text-sm font-semibold text-primary-foreground">{step.number}</span>
                    </div>

                    <div className="flex-1 md:hidden">
                      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{step.duration}</p>
                      <h3 className="mt-1 text-lg font-semibold text-foreground">{step.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                    </div>

                    <div className="hidden md:block md:w-1/2" />
                  </div>
                )
              })}
            </div>
          </div>

          <div className="mt-14 text-center">
            <Button
              onClick={() => setFormOpen(true)}
              size="lg"
              className="h-12 bg-primary px-10 text-base text-primary-foreground shadow-lg hover:bg-primary/90"
            >
              Book Your Free Consultation
            </Button>
            <p className="mt-3 text-sm text-muted-foreground">No obligation. No pressure.</p>
          </div>
        </div>
      </section>

      <LeadFormDialog open={formOpen} onOpenChange={setFormOpen} source="process" />
    </>
  )
}

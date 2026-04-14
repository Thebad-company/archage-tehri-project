import { TrendingUp, Building2, Landmark, Globe } from "lucide-react"

const reasons = [
  {
    icon: TrendingUp,
    title: "Early-stage opportunity",
    description: "Tehri is where Manali and Mussoorie were 15 years ago. Premium values are still accessible — not for long.",
  },
  {
    icon: Building2,
    title: "Infrastructure boom",
    description: "The Tehri Tourism Zone, the new Rishikesh–Karnaprayag rail corridor, and National Highway upgrades are transforming connectivity.",
  },
  {
    icon: Landmark,
    title: "Thriving short-term rental market",
    description: "Mountain homestays in Uttarakhand yield 8–12% annual returns. Your home can work for you when you're away.",
  },
  {
    icon: Globe,
    title: "NRI-friendly ownership",
    description: "Uttarakhand has clear rules for NRI property ownership. Archage handles all documentation and FEMA compliance.",
  },
]

export function InvestmentSection() {
  return (
    <section id="investment" className="bg-[oklch(0.22_0.03_145)] py-24 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-[oklch(0.72_0.10_145)]">
              Investment perspective
            </p>
            <h2 className="mb-5 text-3xl font-semibold leading-tight tracking-tight text-balance sm:text-4xl">
              A home you love
              <br />
              that loves you back.
            </h2>
            <p className="mb-8 text-base leading-relaxed text-white/70">
              We don't like to lead with numbers — a home should feel right before it pencils out. But for those who ask, Tehri's fundamentals are quietly compelling.
            </p>
            <div className="flex flex-col gap-5">
              {reasons.map(({ icon: Icon, title, description }) => (
                <div key={title} className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10">
                    <Icon className="h-5 w-5 text-[oklch(0.72_0.10_145)]" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">{title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-white/65">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4">


            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
              <p className="text-sm text-white/60">
                <span className="font-semibold text-white">Limited availability.</span> We take on a small number of new projects per quarter to ensure every home receives the attention it deserves.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

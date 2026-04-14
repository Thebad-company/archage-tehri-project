import { Waves, Mountain, Leaf, Zap, Sun, Shield } from "lucide-react"

const highlights = [
  {
    icon: Waves,
    title: "Tehri Reservoir Views",
    description: "Asia's one of the largest man-made lakes, stretching 45 km — visible from every Archage home.",
  },
  {
    icon: Mountain,
    title: "Himalayan Backdrop",
    description: "Panoramic views of Gangotri and Kedarnath ranges. A canvas that changes with every season.",
  },
  {
    icon: Leaf,
    title: "Eco-conscious Construction",
    description: "Materials sourced locally, minimal environmental footprint, homes designed to co-exist with nature.",
  },
  {
    icon: Zap,
    title: "Modern Utilities",
    description: "Solar power, reliable water supply, high-speed connectivity — no compromise on modern living.",
  },
  {
    icon: Sun,
    title: "Year-round Liveability",
    description: "Unlike higher Himalayan locations, Tehri's climate is welcoming across all four seasons.",
  },
  {
    icon: Shield,
    title: "Seismically Safe Designs",
    description: "All homes engineered to Zone IV seismic standards — safety is never an afterthought.",
  },
]

export function ProjectHighlightsSection() {
  return (
    <section id="location" className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">
            Why Tehri
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground text-balance sm:text-4xl">
            The finest address
            <br />
            in the Garhwal Himalayas
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground">
            Tehri is not just beautiful — it's strategic. A former royal capital, now home to India's largest reservoir, with infrastructure catching up fast.
          </p>
        </div>

        <div className="mb-12 overflow-hidden rounded-3xl">
          <img
            src="/hero-tehri-lake.webp"
            alt="Panoramic view of Tehri Lake"
            className="h-64 w-full object-cover object-center sm:h-80 lg:h-96"
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-xl border border-border bg-card p-6 shadow-sm transition-all hover:shadow-md hover:border-primary/30"
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="mb-1.5 font-semibold text-foreground">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { value: "~7 hrs", label: "Drive from Delhi" },
            { value: "45 km", label: "Reservoir length" },
            { value: "1,600m", label: "Altitude" },
            { value: "4 hrs", label: "From Dehradun" },
          ].map(({ value, label }) => (
            <div
              key={label}
              className="rounded-xl border border-border bg-card p-5 text-center shadow-sm"
            >
              <p className="text-2xl font-semibold text-primary">{value}</p>
              <p className="mt-1 text-xs text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

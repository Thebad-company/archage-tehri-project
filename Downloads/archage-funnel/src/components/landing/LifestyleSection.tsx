import { Sunrise, Wind, Heart, Users, Coffee, TreePine } from "lucide-react"

const benefits = [
  {
    icon: Sunrise,
    title: "Wake up to the mountains",
    description: "Sunrise over the Tehri reservoir from your own bedroom window. Every single morning.",
  },
  {
    icon: Wind,
    title: "Air worth breathing",
    description: "Leave Delhi's AQI behind. Tehri's crisp mountain air is nature's antidepressant.",
  },
  {
    icon: Heart,
    title: "Reconnect with yourself",
    description: "No notifications loud enough to drown out the sound of forest and flowing water.",
  },
  {
    icon: Users,
    title: "Memories with family",
    description: "Weekends that your children will talk about for the rest of their lives.",
  },
  {
    icon: Coffee,
    title: "Your space, your pace",
    description: "A home designed around how you actually want to live, not a hotel's schedule.",
  },
  {
    icon: TreePine,
    title: "Connected to nature",
    description: "Forest walks, lake views, star-filled nights — a lifestyle the city can never offer.",
  },
]

export function LifestyleSection() {
  return (
    <section className="bg-muted/40 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">
              The life that awaits
            </p>
            <h2 className="mb-5 text-3xl font-semibold tracking-tight text-foreground text-balance sm:text-4xl">
              Not a vacation.
              <br />
              A life you actually live.
            </h2>
            <p className="mb-8 text-base leading-relaxed text-muted-foreground">
              When you own in Tehri, you don't just visit — you arrive. There's a difference between a hotel that resets and a home that's yours. One restores you. The other transforms you.
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {benefits.map(({ icon: Icon, title, description }) => (
                <div key={title} className="flex gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-secondary">
                    <Icon className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground text-sm">{title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="overflow-hidden rounded-2xl">
              <img
                src="/family-mountain-retreat.webp"
                alt="Family enjoying mountain retreat"
                className="h-56 w-full object-cover transition-transform duration-500 hover:scale-105 sm:h-72"
              />
            </div>
            <div className="mt-6 overflow-hidden rounded-2xl">
              <img
                src="/mountain-home-exterior.webp"
                alt="Mountain home exterior"
                className="h-56 w-full object-cover transition-transform duration-500 hover:scale-105 sm:h-72"
              />
            </div>
            <div className="-mt-6 overflow-hidden rounded-2xl">
              <img
                src="/mountain-home-interior.webp"
                alt="Mountain home interior"
                className="h-56 w-full object-cover transition-transform duration-500 hover:scale-105 sm:h-72"
              />
            </div>
            <div className="overflow-hidden rounded-2xl">
              <img
                src="/hero-tehri-lake.webp"
                alt="Tehri lake view"
                className="h-56 w-full object-cover transition-transform duration-500 hover:scale-105 sm:h-72"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

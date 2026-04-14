import { HardHat, ShieldCheck, Truck, Ruler } from "lucide-react"

export function ConstructionShowcase() {
  return (
    <section className="py-24 bg-sage/5">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <div className="relative overflow-hidden rounded-3xl shadow-2xl">
              <img
                src="/construction.png"
                alt="Archage Live Construction Site"
                className="w-full object-cover aspect-[4/3]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

            </div>
          </div>

          <div className="order-1 lg:order-2">
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">
              From Blueprint to Reality
            </p>
            <h2 className="mb-6 text-3xl font-semibold tracking-tight text-foreground text-balance sm:text-4xl">
              Built with Precision.
              <br />
              Executed with Heart.
            </h2>
            <p className="mb-8 text-lg leading-relaxed text-muted-foreground">
              We don't just sell plots; we build legacies. Our dedicated on-ground teams and local supply chains mean we control every nail and every beam.
            </p>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {[
                {
                  icon: ShieldCheck,
                  title: "Seismic Safety",
                  desc: "Engineered to exceed local standards for high-altitude zones.",
                },
                {
                  icon: Truck,
                  title: "Direct Logistics",
                  desc: "We own our supply chain to ensure quality and zero delays.",
                },
                {
                  icon: Ruler,
                  title: "Vastu Compliant",
                  desc: "Balance energy and nature with scientifically oriented designs.",
                },
                {
                  icon: HardHat,
                  title: "Expert Oversight",
                  desc: "Delhi-trained architects supervising local master craftsmen.",
                },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="group">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mb-1 font-semibold text-foreground">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

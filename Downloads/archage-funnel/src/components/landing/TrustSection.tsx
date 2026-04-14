import { Star, Quote } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const testimonials = [
  {
    name: "Vikram Malhotra",
    title: "Founder, EdTech Startup",
    location: "Gurugram",
    quote: "I was skeptical — too many stories of failed hill projects. Archage delivered every single promise on time. My family spent our first winter in Tehri last year. It changed us.",
    rating: 5,
  },
  {
    name: "Priya & Arun Kapoor",
    title: "Senior Partners, Law Firm",
    location: "South Delhi",
    quote: "We got weekly WhatsApp updates with photos and videos throughout the build. Never once felt out of the loop. The home exceeded everything we imagined.",
    rating: 5,
  },
  {
    name: "Neeraj Chandra",
    title: "NRI — settled in London",
    location: "London / Noida",
    quote: "Managing construction from abroad seemed impossible. Archage made it seamless. I walked in for the first time and my home was complete. I cried.",
    rating: 5,
  },
]

const stats = [
  { value: "15+", label: "Homes completed" },
  { value: "98%", label: "On-time delivery" },
  { value: "100%", label: "Client referral rate" },
  { value: "₹0", label: "Pending disputes" },
]

export function TrustSection() {
  return (
    <section className="bg-muted/40 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">
            Why trust us
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground text-balance sm:text-4xl">
            Homes built.
            <br />
            Promises kept.
          </h2>
        </div>

        <div className="mb-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map(({ value, label }) => (
            <div
              key={label}
              className="rounded-xl border border-border bg-card p-6 text-center shadow-sm"
            >
              <p className="text-3xl font-semibold text-primary">{value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {testimonials.map(({ name, title, location, quote, rating }) => (
            <div
              key={name}
              className="relative rounded-2xl border border-border bg-card p-6 shadow-sm"
            >
              <Quote className="absolute right-5 top-5 h-8 w-8 text-border" />
              <div className="mb-4 flex gap-0.5">
                {Array.from({ length: rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="mb-5 text-sm leading-relaxed text-foreground/80 italic">
                "{quote}"
              </p>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-primary">
                  {name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-sm text-foreground">{name}</p>
                  <p className="text-xs text-muted-foreground">{title}</p>
                  <Badge variant="secondary" className="mt-1 text-xs py-0">
                    {location}
                  </Badge>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-border bg-card p-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="text-center">
              <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-2">Founded</p>
              <p className="text-lg font-semibold text-foreground">2018</p>
              <p className="text-sm text-muted-foreground">6 years of mountain home expertise</p>
            </div>
            <div className="text-center">
              <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-2">Coverage</p>
              <p className="text-lg font-semibold text-foreground">Tehri, New Tehri & Kanatal</p>
              <p className="text-sm text-muted-foreground">Prime Garhwal Himalayan locations</p>
            </div>
            <div className="text-center">
              <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-2">Delivery model</p>
              <p className="text-lg font-semibold text-foreground">Fixed-price, turnkey</p>
              <p className="text-sm text-muted-foreground">Contractually guaranteed</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

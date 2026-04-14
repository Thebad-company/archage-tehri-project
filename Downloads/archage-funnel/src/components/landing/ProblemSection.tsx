import { TriangleAlert as AlertTriangle, Clock, Users, TrendingDown, Phone, FileQuestionMark as FileQuestion } from "lucide-react"

const problems = [
  {
    icon: Users,
    title: "Juggling multiple vendors",
    description: "Coordinating architects, contractors, plumbers, and electricians from Delhi is an exhausting full-time job.",
  },
  {
    icon: Clock,
    title: "Endless delays",
    description: "Projects routinely run 2–3x over schedule. You keep waiting, and the goal keeps moving.",
  },
  {
    icon: TrendingDown,
    title: "Budget overruns",
    description: "Surprise costs, material price hikes, and scope creep silently drain your savings.",
  },
  {
    icon: Phone,
    title: "Remote management nightmares",
    description: "Monitoring construction from Delhi without a trusted local eye is nearly impossible.",
  },
  {
    icon: FileQuestion,
    title: "Land due diligence risk",
    description: "Title disputes, zoning violations, and fraudulent sellers are common traps for outsiders.",
  },
  {
    icon: AlertTriangle,
    title: "No accountability",
    description: "When things go wrong, every contractor points at someone else. You're left with the mess.",
  },
]

export function ProblemSection() {
  return (
    <section id="about" className="bg-muted/40 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">
            The real challenge
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground text-balance sm:text-4xl">
            Building in the mountains alone
            <br />
            is harder than it looks
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground">
            Many Delhi NCR professionals dream of a mountain home. Few follow through — not because they can't afford it, but because the process is overwhelming.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="flex gap-4 rounded-xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-destructive/10">
                <Icon className="h-5 w-5 text-destructive" />
              </div>
              <div>
                <h3 className="mb-1 font-semibold text-foreground">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-lg font-medium text-foreground">
            There's a better way.
          </p>
        </div>
      </div>
    </section>
  )
}

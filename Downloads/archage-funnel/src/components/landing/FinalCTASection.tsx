import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Spinner } from "@/components/ui/spinner"
import { CircleCheck as CheckCircle, Phone, Mail } from "lucide-react"

export function FinalCTASection() {
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim() || !phone.trim()) {
      setError("Name and phone number are required.")
      return
    }
    setLoading(true)
    setError("")
    
    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 800))
      console.log("Lead submitted (Simulated):", { name, phone, email, source: "final_cta" })
      setSubmitted(true)
    } catch {
      setError("Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <section
      className="relative py-28 overflow-hidden"
      style={{
        backgroundImage: "url('/mountain-home-exterior.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[oklch(0.22_0.03_145)]/95 via-[oklch(0.22_0.03_145)]/85 to-black/70" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-[oklch(0.72_0.10_145)]">
              Limited slots available
            </p>
            <h2 className="mb-5 text-3xl font-semibold leading-tight tracking-tight text-white text-balance sm:text-4xl lg:text-5xl">
              Your mountain home
              <br />
              is closer than you think.
            </h2>
            <p className="mb-8 text-base leading-relaxed text-white/75">
              We accept a limited number of new projects every quarter to maintain the quality and attention each home deserves. Request your brochure today.
            </p>

            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 text-white/80">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs text-white/50">Call or WhatsApp</p>
                  <p className="text-sm font-medium">+91 70489 44890</p>
                </div>
              </div>

            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/8 p-8 backdrop-blur-md">
            {submitted ? (
              <div className="flex flex-col items-center gap-4 py-8 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/10">
                  <CheckCircle className="h-8 w-8 text-[oklch(0.72_0.10_145)]" />
                </div>
                <h3 className="text-xl font-semibold text-white">Wonderful!</h3>
                <p className="text-white/70">
                  Our team will reach out to {name} within 24 hours with the project brochure and site visit options.
                </p>
              </div>
            ) : (
              <>
                <h3 className="mb-1 text-xl font-semibold text-white">
                  Get the Project Brochure
                </h3>
                <p className="mb-6 text-sm text-white/65">
                  Pricing, design catalogue, and site visit scheduling — all in one package.
                </p>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="cta-name" className="text-white/80">Full Name <span className="text-red-400">*</span></Label>
                    <Input
                      id="cta-name"
                      placeholder="Rahul Sharma"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="border-white/20 bg-white/10 text-white placeholder:text-white/40 focus-visible:ring-[oklch(0.72_0.10_145)]"
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="cta-phone" className="text-white/80">Phone Number <span className="text-red-400">*</span></Label>
                    <Input
                      id="cta-phone"
                      type="tel"
                      placeholder="+91 70489 XXXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="border-white/20 bg-white/10 text-white placeholder:text-white/40 focus-visible:ring-[oklch(0.72_0.10_145)]"
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="cta-email" className="text-white/80">Email Address</Label>
                    <Input
                      id="cta-email"
                      type="email"
                      placeholder="rahul@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="border-white/20 bg-white/10 text-white placeholder:text-white/40 focus-visible:ring-[oklch(0.72_0.10_145)]"
                    />
                  </div>

                  {error && <p className="text-sm text-red-400">{error}</p>}
                  <Button
                    type="submit"
                    disabled={loading}
                    size="lg"
                    className="mt-1 h-12 w-full bg-primary text-primary-foreground shadow-lg hover:bg-primary/90"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <Spinner className="h-4 w-4" />
                        Sending...
                      </span>
                    ) : (
                      "Send Me the Brochure"
                    )}
                  </Button>
                  <p className="text-center text-xs text-white/40">No spam. We respect your privacy.</p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

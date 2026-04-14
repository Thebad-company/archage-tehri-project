import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Spinner } from "@/components/ui/spinner"
import { CircleCheck as CheckCircle, Mountain } from "lucide-react"

interface LeadFormDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  source?: string
}

export function LeadFormDialog({ open, onOpenChange, source = "landing_page" }: LeadFormDialogProps) {
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim() || !phone.trim()) {
      setError("Please provide your name and phone number.")
      return
    }
    setLoading(true)
    setError("")
    
    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 800))
      console.log("Lead submitted (Simulated):", { name, phone, email, message, source })
      setSubmitted(true)
    } catch {
      setError("Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  function handleClose(open: boolean) {
    if (!open) {
      setTimeout(() => {
        setName("")
        setPhone("")
        setEmail("")
        setMessage("")
        setSubmitted(false)
        setError("")
      }, 300)
    }
    onOpenChange(open)
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        {submitted ? (
          <div className="flex flex-col items-center gap-4 py-8 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
              <CheckCircle className="h-8 w-8 text-primary" />
            </div>
            <DialogTitle className="text-xl font-semibold text-foreground">
              We'll be in touch soon
            </DialogTitle>
            <p className="text-muted-foreground">
              Thank you, {name}. Our team will call you within 24 hours to share the project brochure and arrange a site visit.
            </p>
            <Button onClick={() => handleClose(false)} className="mt-2 bg-primary text-primary-foreground hover:bg-primary/90">
              Close
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <div className="mb-1 flex items-center gap-2">
                <Mountain className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium text-primary uppercase tracking-wider">Archage</span>
              </div>
              <DialogTitle className="text-xl font-semibold text-foreground">
                Get the Project Brochure
              </DialogTitle>
              <DialogDescription>
                Receive full pricing, design options, and site visit details for your mountain home in Tehri.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="mt-2 flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="lead-name">Full Name <span className="text-destructive">*</span></Label>
                <Input
                  id="lead-name"
                  placeholder="Rahul Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="lead-phone">Phone Number <span className="text-destructive">*</span></Label>
                <Input
                  id="lead-phone"
                  type="tel"
                  placeholder="+91 98100 XXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="lead-email">Email Address</Label>
                <Input
                  id="lead-email"
                  type="email"
                  placeholder="rahul@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="lead-message">Any specific questions?</Label>
                <Textarea
                  id="lead-message"
                  placeholder="Plot size, budget range, timeline..."
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>
              {error && (
                <p className="text-sm text-destructive">{error}</p>
              )}
              <Button type="submit" disabled={loading} className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-11">
                {loading ? (
                  <span className="flex items-center gap-2">
                    <Spinner className="h-4 w-4" />
                    Sending...
                  </span>
                ) : (
                  "Send Me the Brochure"
                )}
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                No spam. We respect your privacy.
              </p>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}

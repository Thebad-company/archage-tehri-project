import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { LeadFormDialog } from "./LeadFormDialog"

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [formOpen, setFormOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", handler, { passive: true })
    return () => window.removeEventListener("scroll", handler)
  }, [])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-border"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Archage Logo" className="h-10 w-auto object-contain" />
            <span
              className={`text-xl font-bold tracking-[0.2em] transition-colors ${
                scrolled ? "text-foreground" : "text-white [text-shadow:_0_1px_4px_rgb(0_0_0_/_30%)]"
              }`}
            >
              ARCHAGE
            </span>
          </div>

          <Button
            onClick={() => setFormOpen(true)}
            size="sm"
            className="bg-primary text-primary-foreground shadow-md hover:bg-primary/90"
          >
            Get Details
          </Button>
        </div>
      </header>

      <LeadFormDialog open={formOpen} onOpenChange={setFormOpen} source="navbar" />
    </>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-card py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <img src="/logo.png" alt="Archage Logo" className="h-10 w-auto object-contain" />
              <span className="text-xl font-bold tracking-[0.2em] text-foreground">
                ARCHAGE
              </span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
              Curating high-fidelity mountain retreats in the Garhwal Himalayas. We handle everything, so you can focus on the view.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <nav className="flex flex-col gap-3">
              {[
                { label: "About Tehri", href: "#about" },
                { label: "Build Process", href: "#process" },
                { label: "Location", href: "#location" },
                { label: "Investment", href: "#investment" },
              ].map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Contact</h4>
            <div className="flex flex-col gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">Call Us</p>
                <p className="text-sm text-foreground hover:text-primary transition-colors cursor-pointer">+91 70489 44890</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">Mon–Fri | 9am–5pm IST</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">Visit Us</p>
                <p className="text-sm text-foreground leading-relaxed">
                  C-64 Nizamuddin East,<br />
                  New Delhi, 110013
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Archage Private Limited. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-muted-foreground hover:text-foreground">Privacy Policy</a>
            <a href="#" className="text-xs text-muted-foreground hover:text-foreground">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

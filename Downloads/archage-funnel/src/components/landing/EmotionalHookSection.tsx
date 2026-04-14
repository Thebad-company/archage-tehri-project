export function EmotionalHookSection() {
  return (
    <section id="emotional-hook" className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">
            Two worlds. One choice.
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground text-balance sm:text-4xl">
            You've worked hard to build the life you have.
            <br />
            Shouldn't you have a place to actually enjoy it?
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="group relative overflow-hidden rounded-2xl">
            <img
              src="/city-chaos-delhi.webp"
              alt="Delhi city traffic and pollution"
              className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-105 md:h-96"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <p className="text-sm font-medium uppercase tracking-widest text-white/60">Every Monday</p>
              <h3 className="mt-1 text-xl font-semibold text-white">
                Traffic. Deadlines. Noise. Pollution.
              </h3>
              <p className="mt-2 text-sm text-white/70">
                The relentless grind that never seems to end.
              </p>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-2xl">
            <img
              src="/mountain-home-interior.webp"
              alt="Peaceful mountain home interior"
              className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-105 md:h-96"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <p className="text-sm font-medium uppercase tracking-widest text-[oklch(0.82_0.12_145)]">Every Weekend</p>
              <h3 className="mt-1 text-xl font-semibold text-white">
                Mountains. Silence. Space. Clarity.
              </h3>
              <p className="mt-2 text-sm text-white/70">
                A home that restores you, just 7 hours away.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-border bg-muted/50 p-8 text-center">
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-foreground/80">
            "You don't need to choose between ambition and peace. The Himalayas have always been within reach — you just needed the right partner to take you there."
          </p>
          <p className="mt-4 text-sm font-medium text-muted-foreground">— Archage's founding principle</p>
        </div>
      </div>
    </section>
  )
}

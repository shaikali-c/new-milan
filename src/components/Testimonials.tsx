import { SectionHeading, Stagger, StaggerItem } from "./Reveal";

const reviews = [
  {
    name: "Priya S.",
    role: "Daily regular · 2 years",
    quote:
      "My mornings literally start at New Milan. The Milan Latte is better than any big-chain coffee, and the staff already knows my order before I reach the counter.",
    initials: "PS",
  },
  {
    name: "Daniel M.",
    role: "Lives around the corner",
    quote:
      "It's dangerous how convenient this place is. Fresh juice for the gym, snacks for the kids, groceries on the way home — one stop, done. The quality never dips.",
    initials: "DM",
  },
  {
    name: "Aisha K.",
    role: "Freelancer & smoothie addict",
    quote:
      "The green detox smoothie is my daily reset. Everything tastes genuinely fresh, the shop is spotless, and there's always a smile at the till. 10/10 neighbourhood gem.",
    initials: "AK",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5 text-gold-400" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden>
          <path d="M9.05 2.9c.3-.9 1.6-.9 1.9 0l1.4 4.2a1 1 0 0 0 .95.7h4.4c1 0 1.4 1.2.6 1.8l-3.6 2.6a1 1 0 0 0-.35 1.1l1.4 4.2c.3.9-.75 1.7-1.55 1.1l-3.6-2.6a1 1 0 0 0-1.2 0l-3.6 2.6c-.8.6-1.85-.2-1.55-1.1l1.4-4.2a1 1 0 0 0-.35-1.1L1.7 9.6c-.8-.6-.4-1.8.6-1.8h4.4a1 1 0 0 0 .95-.7l1.4-4.2Z" />
        </svg>
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 sm:py-28">
      <div aria-hidden className="pointer-events-none absolute right-0 top-10 h-80 w-80 rounded-full bg-forest-500/20 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Loved by locals"
          title={
            <>
              Don't take our word — <em className="gold-text not-italic">take theirs</em>
            </>
          }
          sub="Hundreds of neighbours, one shared habit: stopping by New Milan."
        />

        <Stagger className="mt-14 grid gap-5 md:grid-cols-3">
          {reviews.map((r) => (
            <StaggerItem key={r.name}>
              <blockquote className="group relative flex h-full flex-col rounded-3xl glass p-7 transition-all duration-500 hover:-translate-y-2 hover:border-gold-500/30 hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
                <span aria-hidden className="font-display text-6xl leading-none text-gold-500/25 transition-colors duration-500 group-hover:text-gold-500/50">
                  "
                </span>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-cream/90 sm:text-[15px]">{r.quote}</p>
                <footer className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-500/15 font-display font-semibold text-gold-400 ring-1 ring-gold-500/30">
                    {r.initials}
                  </span>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-cream">{r.name}</p>
                    <p className="text-xs text-cream-dim">{r.role}</p>
                  </div>
                  <Stars />
                </footer>
              </blockquote>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

import { Reveal, Stagger, StaggerItem } from "./Reveal";

const benefits = [
  {
    title: "Fresh, every single day",
    text: "Juices pressed on the spot, bakes delivered each morning, produce rotated daily. If it isn't fresh, it isn't on our shelves.",
  },
  {
    title: "Early birds & night owls welcome",
    text: "Open 7 AM to 11 PM, seven days a week. Pre-work espresso or a midnight snack run — we've got you.",
  },
  {
    title: "In and out in minutes",
    text: "Smart layout, quick counters and a team that remembers your order. Convenience is literally in our name.",
  },
  {
    title: "Loyalty that pays you back",
    text: "Every 9th drink is on the house with the New Milan card. Regulars aren't just customers — they're family.",
  },
];

export function Benefits() {
  return (
    <section id="benefits" className="relative overflow-hidden py-24 sm:py-28">
      <div aria-hidden className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-gold-500/8 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20">
        {/* image side */}
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative">
            <div aria-hidden className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-gold-500/20 to-forest-600/30 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/15 shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
              <img
                src="https://images.pexels.com/photos/7405059/pexels-photo-7405059.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                alt="Freshly baked pastries in a glass display case at New Milan"
                loading="lazy"
                className="h-[380px] w-full object-cover sm:h-[460px] transition-transform duration-700 hover:scale-105"
              />
            </div>
            {/* floating badge */}
            <div className="absolute -bottom-6 left-6 rounded-2xl glass-strong px-5 py-4 shadow-xl animate-float">
              <p className="font-display text-2xl font-semibold text-gold-400">Since 2015</p>
              <p className="text-xs text-cream-dim">Serving the neighbourhood daily</p>
            </div>
            <div className="absolute -top-5 right-6 rounded-full glass-strong px-4 py-2 text-sm font-bold text-cream shadow-xl animate-float-slow">
              🥐 Baked fresh at 6 AM
            </div>
          </div>
        </Reveal>

        {/* copy side */}
        <div className="order-1 lg:order-2">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold tracking-[0.2em] uppercase text-gold-400">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-500 animate-pulse-soft" />
              Why New Milan
            </span>
            <h2 className="mt-5 font-display text-4xl leading-[1.08] font-medium text-cream sm:text-5xl">
              The corner shop, <em className="gold-text not-italic">reimagined</em>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-cream-dim sm:text-lg">
              We took everything you love about a café, a juice bar and your trusted grocer —
              and put it behind one friendly counter.
            </p>
          </Reveal>

          <Stagger className="mt-10 space-y-4">
            {benefits.map((b) => (
              <StaggerItem key={b.title}>
                <div className="group flex gap-4 rounded-2xl glass p-5 transition-all duration-300 hover:border-gold-500/30 hover:bg-white/[0.08] hover:translate-x-1.5">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold-500/15 text-gold-400 ring-1 ring-gold-500/30 transition-all duration-300 group-hover:bg-gold-500 group-hover:text-forest-950">
                    <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden>
                      <path fillRule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.8 3.8 6.8-6.8a1 1 0 0 1 1.4 0Z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-cream">{b.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-cream-dim">{b.text}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

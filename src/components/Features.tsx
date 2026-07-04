import { SectionHeading, Stagger, StaggerItem } from "./Reveal";

const features = [
  {
    icon: "🍊",
    title: "Cold-Pressed Juice",
    text: "Squeezed fresh through the day — never bottled yesterday. Seasonal fruit, zero shortcuts, pure sunshine in a glass.",
    accent: "from-orange-400/20",
  },
  {
    icon: "☕",
    title: "Barista Coffee",
    text: "Slow-roasted beans, perfectly pulled shots, silky micro-foam. Your daily ritual, elevated to a small luxury.",
    accent: "from-amber-500/20",
  },
  {
    icon: "🥨",
    title: "Snacks & Fresh Bakes",
    text: "Buttery croissants, crunchy bites and guilt-free munchies — restocked every morning, gone by evening for a reason.",
    accent: "from-yellow-300/20",
  },
  {
    icon: "🛒",
    title: "Everyday Grocery",
    text: "From milk and bread to that one thing you forgot — 500+ essentials, fair prices, and a queue that actually moves.",
    accent: "from-emerald-400/20",
  },
];

export function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-72 max-w-[700px] -translate-x-1/2 rounded-full bg-forest-600/25 blur-[120px]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="One stop. Four cravings."
          title={
            <>
              Everything fresh,{" "}
              <em className="gold-text not-italic">all in one place</em>
            </>
          }
          sub="Why make four stops when New Milan does it all? Morning coffee, midday juice, evening snacks, and the grocery run in between."
        />

        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <StaggerItem key={f.title}>
              <article className="group relative h-full overflow-hidden rounded-3xl glass p-7 transition-all duration-500 hover:-translate-y-2 hover:border-gold-500/30 hover:shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
                <div
                  aria-hidden
                  className={`absolute -top-16 -right-16 h-40 w-40 rounded-full bg-gradient-to-br ${f.accent} to-transparent blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
                />
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-forest-800 text-3xl ring-1 ring-white/10 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:ring-gold-500/40">
                  {f.icon}
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-cream">
                  {f.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-cream-dim">
                  {f.text}
                </p>
                <span className="mt-5 inline-block h-px w-8 bg-gold-500/50 transition-all duration-500 group-hover:w-16 group-hover:bg-gold-400" />
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

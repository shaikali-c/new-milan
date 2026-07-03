import { Reveal } from "./Reveal";

const words = ["FRESH JUICE", "BARISTA COFFEE", "TASTY SNACKS", "DAILY GROCERY", "CONVENIENCE", "OPEN 7 AM – 11 PM"];

const proof = [
  { icon: "⭐", title: "4.9 / 5 rating", sub: "300+ happy local reviews" },
  { icon: "🥤", title: "25,000+ cups", sub: "juices & coffees served" },
  { icon: "🛒", title: "500+ essentials", sub: "stocked fresh every day" },
  { icon: "⚡", title: "Under 3 minutes", sub: "average serve time" },
];

export function Marquee() {
  return (
    <section aria-label="Highlights" className="relative py-10">
      {/* scrolling ribbon */}
      <div className="relative overflow-hidden border-y border-white/10 bg-forest-900/60 py-4 backdrop-blur-sm">
        <div className="flex w-max animate-marquee gap-0 whitespace-nowrap" aria-hidden>
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center">
              {words.map((w) => (
                <span key={`${dup}-${w}`} className="flex items-center gap-6 px-6 text-sm font-bold tracking-[0.3em] text-cream-dim">
                  {w}
                  <span className="text-gold-500">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* proof stats */}
      <div className="mx-auto mt-12 grid max-w-6xl grid-cols-2 gap-4 px-4 sm:px-6 lg:grid-cols-4">
        {proof.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08}>
            <div className="group h-full rounded-2xl glass p-5 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-gold-500/30 hover:bg-white/[0.08]">
              <span className="text-2xl transition-transform duration-300 group-hover:scale-125 inline-block">{p.icon}</span>
              <p className="mt-2 font-display text-xl font-semibold text-cream">{p.title}</p>
              <p className="mt-1 text-xs text-cream-dim sm:text-sm">{p.sub}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

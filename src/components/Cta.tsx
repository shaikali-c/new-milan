import { Reveal } from "./Reveal";

export function Cta() {
  return (
    <section id="visit" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10">
            {/* background image + overlays */}
            <img
              src="https://images.pexels.com/photos/11009205/pexels-photo-11009205.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              alt=""
              aria-hidden
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-forest-950/95 via-forest-900/85 to-forest-800/70" />
            <div aria-hidden className="absolute -top-24 right-10 h-64 w-64 rounded-full bg-gold-500/20 blur-[90px] animate-pulse-soft" />

            <div className="relative px-6 py-16 text-center sm:px-14 sm:py-20">
              <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold tracking-[0.2em] uppercase text-gold-400">
                ✦ Your daily stop awaits
              </span>
              <h2 className="mx-auto mt-6 max-w-2xl font-display text-4xl leading-[1.06] font-medium text-cream sm:text-5xl lg:text-6xl">
                Come thirsty. <br className="sm:hidden" />
                Leave <em className="gold-text not-italic">happy.</em>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-cream-dim sm:text-lg">
                Swing by New Milan today — first-time visitors get{" "}
                <span className="font-bold text-gold-400">10% off</span> any juice or coffee.
                Just say the website sent you. ☕
              </p>

              <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <a
                  href="https://maps.google.com/?q=New+Milan+Juice+Coffee+Snacks+Grocery"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-8 py-4 text-base font-bold text-forest-950 shadow-[0_8px_36px_rgba(242,194,48,0.45)] transition-all duration-300 hover:bg-gold-400 hover:-translate-y-1 hover:shadow-[0_12px_48px_rgba(242,194,48,0.6)] sm:w-auto"
                >
                  📍 Get Directions
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </a>
                <a
                  href="tel:+10000000000"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full glass px-8 py-4 text-base font-semibold text-cream transition-all duration-300 hover:border-gold-500/40 hover:bg-white/10 hover:-translate-y-1 sm:w-auto"
                >
                  📞 Call Ahead & Order
                </a>
              </div>

              <div className="mx-auto mt-10 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  ["🕖", "Open Daily", "7 AM — 11 PM"],
                  ["📍", "Find Us", "Main Street, City Centre"],
                  ["💳", "Easy Pay", "Cards, cash & wallets"],
                ].map(([icon, t, s]) => (
                  <div key={t} className="rounded-2xl glass px-4 py-3.5 transition-all duration-300 hover:border-gold-500/30 hover:-translate-y-0.5">
                    <p className="text-sm font-bold text-cream">
                      {icon} {t}
                    </p>
                    <p className="mt-0.5 text-xs text-cream-dim">{s}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import { motion, useReducedMotion } from "framer-motion";
import img from "../assets/two.jpg";
import img2 from "../assets/one.jpg";
import img3 from "../assets/three.jpg";
import img4 from "../assets/five.jpg";

const IMG_COFFEE =
  "https://images.pexels.com/photos/10540638/pexels-photo-10540638.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=700";
const IMG_JUICE =
  "https://images.pexels.com/photos/17612826/pexels-photo-17612826.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";
const IMG_SNACK =
  "https://images.pexels.com/photos/32355725/pexels-photo-32355725.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";

const ease = [0.21, 0.65, 0.29, 0.99] as const;

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-32 pb-16 sm:pt-40 lg:pb-24"
    >
      {/* ambient background */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-forest-600/40 blur-[140px] animate-pulse-soft" />
        <div className="absolute top-1/3 -left-40 h-96 w-96 rounded-full bg-gold-500/10 blur-[120px] animate-pulse-soft" />
        <div className="absolute right-[-10%] bottom-0 h-[420px] w-[420px] rounded-full bg-forest-500/25 blur-[130px]" />
        {/* grain-ish grid */}
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(246,241,227,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(246,241,227,.5) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        {/* Copy */}
        <div className="text-center lg:text-left">
          <motion.span
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="inline-flex items-center gap-2.5 rounded-full glass px-4 py-2 text-xs font-semibold tracking-wide text-cream"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gold-500" />
            </span>
            Open Daily · 7 AM — 11 PM
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="mt-6 font-display text-5xl leading-[1.04] font-medium tracking-tight text-cream sm:text-6xl lg:text-7xl"
          >
            Sip fresh.
            <br />
            Snack happy.
            <br />
            <em className="gold-text not-italic font-semibold">
              Stock up easy.
            </em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22, ease }}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-cream-dim sm:text-lg lg:mx-0"
          >
            New Milan is your neighbourhood's favourite stop — cold-pressed
            juices, barista-crafted coffee, irresistible snacks, and everyday
            grocery essentials, all under one warm roof.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.34, ease }}
            className="mt-9 flex flex-col items-center gap-4 sm:flex-row lg:justify-start sm:justify-center"
          >
            <a
              href="#menu"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-8 py-4 text-base font-bold text-forest-950 shadow-[0_8px_36px_rgba(242,194,48,0.4)] transition-all duration-300 hover:bg-gold-400 hover:shadow-[0_10px_44px_rgba(242,194,48,0.55)] hover:-translate-y-1 sm:w-auto"
            >
              Explore the Menu
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
            <a
              href="#showcase"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full glass px-8 py-4 text-base font-semibold text-cream transition-all duration-300 hover:border-gold-500/40 hover:bg-white/10 hover:-translate-y-1 sm:w-auto"
            >
              See What's Fresh
            </a>
          </motion.div>

          {/* mini stats */}
          <motion.dl
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.48, ease }}
            className="mt-12 grid grid-cols-3 gap-4 border-t border-white/10 pt-8 text-center lg:text-left"
          >
            {[
              ["25k+", "Cups poured"],
              ["4.9★", "Local rating"],
              ["500+", "Daily essentials"],
            ].map(([num, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="font-display text-2xl font-semibold text-gold-400 sm:text-3xl">
                  {num}
                </dd>
                <dd className="mt-1 text-xs font-medium tracking-wide text-cream-dim sm:text-sm">
                  {label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Visual collage */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.25, ease }}
            className="relative"
          >
            {/* glow behind */}
            <div
              aria-hidden
              className="absolute inset-8 rounded-[3rem] bg-gold-500/20 blur-[70px]"
            />

            <div className={reduce ? "" : "animate-float"}>
              <div className="relative overflow-hidden rounded-[2rem] border border-white/15 shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
                <img
                  src={img}
                  alt="Milk being poured into a tall glass of iced coffee"
                  className="h-[420px] w-full object-cover sm:h-[520px]"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 rounded-2xl glass-strong px-4 py-3">
                  <p className="text-xs font-semibold tracking-[0.18em] text-gold-400 uppercase">
                    Signature
                  </p>
                  <p className="font-display text-lg text-cream">
                    Iced Milan Latte
                  </p>
                </div>
              </div>
            </div>

            {/* floating juice card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.6, ease }}
              className={`absolute -right-4 -top-6 w-36 sm:-right-8 sm:w-44 ${reduce ? "" : "animate-float-slow"}`}
            >
              <div className="overflow-hidden rounded-3xl border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.45)] bg-neutral-400/90">
                <img
                  src={img2}
                  alt="Fresh green smoothie with mint"
                  className="h-40 w-full object-cover sm:h-48"
                  loading="lazy"
                />
              </div>
              <div className="mx-3 -mt-5 rounded-xl glass-strong px-3 py-2 text-center bg-neutral-800 z-100">
                <p className="text-[11px] font-bold text-cream">
                  Latte & Macha
                </p>
              </div>
            </motion.div>

            {/* floating snack card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.75, ease }}
              className={`absolute -bottom-8 -left-4 w-40 sm:-left-10 sm:w-52 ${reduce ? "" : "animate-float-slow"}`}
              style={{ animationDelay: "1.4s" }}
            >
              <div className="overflow-hidden rounded-3xl border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.45)] bg-neutral-400/50">
                <img
                  src={img4}
                  alt="Croissant served with iced coffee"
                  className="h-28 w-full object-cover sm:h-36"
                  loading="lazy"
                />
              </div>
              <div className="mx-3 -mt-5 rounded-xl glass-strong px-3 py-2 text-center z-100">
                <p className="text-[11px] font-bold text-cream">
                  Fresh Bakes & Snacks 🥐
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

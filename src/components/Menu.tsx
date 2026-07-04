import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal, SectionHeading } from "./Reveal";
import { cn } from "../utils/cn";

type Item = {
  name: string;
  desc: string;
  price: string;
  tag?: "Bestseller" | "New" | "Fan Favourite";
};

const menus: Record<string, { emoji: string; items: Item[] }> = {
  Coffee: {
    emoji: "☕",
    items: [
      {
        name: "Iced Milan Latte",
        desc: "Double espresso, silky cold milk, house vanilla syrup",
        price: "$4.90",
        tag: "Bestseller",
      },
      {
        name: "Classic Cappuccino",
        desc: "Rich crema, velvety micro-foam, cocoa dust",
        price: "$3.90",
      },
      {
        name: "Caramel Cold Brew",
        desc: "18-hour slow brew over ice with salted caramel",
        price: "$5.20",
        tag: "Fan Favourite",
      },
      {
        name: "Flat White",
        desc: "Bold double ristretto with smooth steamed milk",
        price: "$4.20",
      },
      {
        name: "Mocha Milano",
        desc: "Espresso, Belgian chocolate, whipped cream cloud",
        price: "$5.50",
        tag: "New",
      },
    ],
  },
  "Fresh Juice": {
    emoji: "🍹",
    items: [
      {
        name: "Sunrise Orange",
        desc: "Pure squeezed oranges — nothing else, ever",
        price: "$4.50",
        tag: "Bestseller",
      },
      {
        name: "Mango Tango Smoothie",
        desc: "Ripe mango, yogurt, a squeeze of lime",
        price: "$5.50",
        tag: "Fan Favourite",
      },
      {
        name: "Green Detox",
        desc: "Spinach, cucumber, apple, mint & ginger kick",
        price: "$5.90",
      },
      {
        name: "Berry Blast",
        desc: "Strawberry, blueberry & pomegranate blend",
        price: "$5.70",
      },
      {
        name: "Watermelon Cooler",
        desc: "Chilled watermelon with a hint of basil",
        price: "$4.20",
        tag: "New",
      },
    ],
  },
  Snacks: {
    emoji: "🥐",
    items: [
      {
        name: "Butter Croissant",
        desc: "Flaky, golden, baked fresh at 6 AM sharp",
        price: "$2.90",
        tag: "Bestseller",
      },
      {
        name: "Chocolate Chunk Cookie",
        desc: "Crisp edges, molten centre, dangerous",
        price: "$2.50",
      },
      {
        name: "Grilled Panini",
        desc: "Mozzarella, tomato & pesto on ciabatta",
        price: "$5.90",
        tag: "Fan Favourite",
      },
      {
        name: "Fruit & Nut Cup",
        desc: "Seasonal fruit with honey-roasted almonds",
        price: "$3.90",
      },
      {
        name: "Loaded Nachos",
        desc: "Warm cheese, salsa & jalapeños to share",
        price: "$4.90",
      },
    ],
  },
};

const tabs = Object.keys(menus);

export function Menu() {
  const [active, setActive] = useState(tabs[0]);

  return (
    <section id="menu" className="relative py-24 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3
                   h-[240px] w-[320px]
                   sm:h-[420px] sm:w-[700px]
                   -translate-x-1/2
                   rounded-full
                   bg-gold-500/6
                   blur-[70px] sm:blur-[130px]"
      />
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="The Menu"
          title={
            <>
              Today's{" "}
              <em className="gold-text not-italic">top pours & picks</em>
            </>
          }
          sub="A taste of what's on the counter. Full menu in store — ask the team what's fresh today."
        />

        {/* tabs */}
        <Reveal delay={0.1} className="mt-10 flex justify-center">
          <div
            className="inline-flex rounded-full glass p-1.5"
            role="tablist"
            aria-label="Menu categories"
          >
            {tabs.map((t) => (
              <button
                key={t}
                role="tab"
                aria-selected={active === t}
                onClick={() => setActive(t)}
                className={cn(
                  "relative rounded-full px-4 py-2.5 text-sm font-bold transition-colors duration-300 sm:px-6",
                  active === t
                    ? "text-forest-950"
                    : "text-cream-dim hover:text-cream",
                )}
              >
                {active === t && (
                  <motion.span
                    layoutId="menu-tab"
                    className="absolute inset-0 rounded-full bg-gold-500 shadow-[0_4px_20px_rgba(242,194,48,0.4)]"
                    transition={{
                      type: "spring",
                      bounce: 0.25,
                      duration: 0.55,
                    }}
                  />
                )}
                <span className="relative">
                  {menus[t].emoji} {t}
                </span>
              </button>
            ))}
          </div>
        </Reveal>

        {/* menu card */}
        <Reveal delay={0.15} className="mt-10">
          <div className="relative overflow-hidden rounded-[2rem] glass-strong p-6 sm:p-10 shadow-[0_30px_80px_rgba(0,0,0,0.4)]">
            <div
              aria-hidden
              className="absolute -top-24 -right-24 h-56 w-56 rounded-full bg-gold-500/10 blur-3xl"
            />
            <AnimatePresence mode="wait">
              <motion.ul
                key={active}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.21, 0.65, 0.29, 0.99] }}
                className="relative space-y-1"
              >
                {menus[active].items.map((item, i) => (
                  <motion.li
                    key={item.name}
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * i, duration: 0.4 }}
                  >
                    <div className="group flex items-baseline rounded-2xl px-3 py-4 transition-colors duration-300 hover:bg-white/[0.05] sm:px-5">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-lg font-semibold text-cream transition-colors duration-300 group-hover:text-gold-300 sm:text-xl">
                            {item.name}
                          </h3>
                          {item.tag && (
                            <span
                              className={cn(
                                "rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wide uppercase",
                                item.tag === "Bestseller" &&
                                  "bg-gold-500/15 text-gold-400 ring-1 ring-gold-500/40",
                                item.tag === "New" &&
                                  "bg-emerald-400/10 text-emerald-300 ring-1 ring-emerald-400/40",
                                item.tag === "Fan Favourite" &&
                                  "bg-orange-400/10 text-orange-300 ring-1 ring-orange-400/40",
                              )}
                            >
                              {item.tag}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-sm text-cream-dim">
                          {item.desc}
                        </p>
                      </div>
                      <span
                        aria-hidden
                        className="dotted-leader hidden sm:block"
                      />
                      <span className="ml-auto shrink-0 pl-4 font-display text-lg font-semibold text-gold-400 sm:ml-0 sm:pl-0 sm:text-xl">
                        {item.price}
                      </span>
                    </div>
                  </motion.li>
                ))}
              </motion.ul>
            </AnimatePresence>

            <p className="relative mt-8 border-t border-white/10 pt-6 text-center text-xs text-cream-dim">
              🌿 Made fresh to order · Dairy-free & sugar-free options available
              · Prices include tax
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

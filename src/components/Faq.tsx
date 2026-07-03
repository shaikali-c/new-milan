import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SectionHeading, Stagger, StaggerItem } from "./Reveal";
import { cn } from "../utils/cn";

const faqs = [
  {
    q: "What are your opening hours?",
    a: "We're open every single day from 7 AM to 11 PM — including weekends and most holidays. Early espresso or a late-night snack run, the lights are on.",
  },
  {
    q: "Are your juices really made fresh?",
    a: "Absolutely. Every juice and smoothie is pressed or blended the moment you order it. We never pre-bottle, never add concentrates, and our fruit is restocked daily.",
  },
  {
    q: "Do you have sugar-free or dairy-free options?",
    a: "Yes! We offer oat, almond and soy milk for all coffees, and every juice can be made with zero added sugar. Just ask at the counter — we love a custom order.",
  },
  {
    q: "Can I order snacks and groceries together?",
    a: "That's the whole point of New Milan! Grab your latte, pick a fresh croissant, and fill a basket with essentials — one queue, one payment, out the door in minutes.",
  },
  {
    q: "How does the loyalty card work?",
    a: "Simple: pick up a free New Milan card at the till, get a stamp with every drink, and your 9th one is on the house. No app downloads, no fine print.",
  },
  {
    q: "Do you cater for offices or events?",
    a: "We do! Coffee trays, juice boxes and snack platters for meetings and gatherings. Give us a day's notice and we'll have everything ready for pickup.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Good to know"
          title={
            <>
              Questions? <em className="gold-text not-italic">We've got answers</em>
            </>
          }
        />

        <Stagger className="mt-12 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <StaggerItem key={f.q}>
                <div
                  className={cn(
                    "overflow-hidden rounded-2xl glass transition-all duration-300",
                    isOpen && "border-gold-500/30 bg-white/[0.07]"
                  )}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-display text-base font-semibold text-cream sm:text-lg">{f.q}</span>
                    <span
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/5 text-gold-400 ring-1 ring-white/10 transition-all duration-300",
                        isOpen && "rotate-45 bg-gold-500 text-forest-950"
                      )}
                    >
                      <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden>
                        <path d="M10 4a1 1 0 0 1 1 1v4h4a1 1 0 1 1 0 2h-4v4a1 1 0 1 1-2 0v-4H5a1 1 0 1 1 0-2h4V5a1 1 0 0 1 1-1Z" />
                      </svg>
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.21, 0.65, 0.29, 0.99] }}
                      >
                        <p className="px-6 pb-6 text-sm leading-relaxed text-cream-dim sm:text-[15px]">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

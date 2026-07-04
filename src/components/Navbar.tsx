import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "./Logo";
import { cn } from "../utils/cn";

const links = [
  { label: "Fresh Picks", href: "#showcase" },
  { label: "Why Us", href: "#benefits" },
  { label: "Menu", href: "#menu" },
  { label: "Reviews", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.21, 0.65, 0.29, 0.99] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div
        className={cn(
          "mx-auto flex w-full max-w-7xl items-center justify-between px-4 transition-all duration-500 sm:px-6",
          scrolled ? "mt-3" : "mt-0",
        )}
      >
        <div
          className={cn(
            "flex w-full items-center justify-between rounded-2xl px-4 py-3 transition-all duration-500 sm:px-6",
            scrolled
              ? "glass-strong shadow-[0_8px_40px_rgba(0,0,0,0.35)]"
              : "border border-transparent",
          )}
        >
          <Logo compact />

          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Primary"
          >
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="relative rounded-full px-4 py-2 text-sm font-medium text-cream-dim transition-colors duration-300 hover:text-gold-400 after:absolute after:bottom-1 after:left-1/2 after:h-px after:w-0 after:-translate-x-1/2 after:bg-gold-500 after:transition-all after:duration-300 hover:after:w-6"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#visit"
              className="group hidden items-center gap-2 rounded-full bg-gold-500 px-5 py-2.5 text-sm font-bold text-forest-950 shadow-[0_4px_24px_rgba(242,194,48,0.35)] transition-all duration-300 hover:bg-gold-400 hover:shadow-[0_6px_32px_rgba(242,194,48,0.5)] hover:-translate-y-0.5 sm:inline-flex"
            >
              Visit Us
              <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                →
              </span>
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="flex h-10 w-10 items-center justify-center rounded-xl glass text-cream lg:hidden"
            >
              <div className="space-y-1.5">
                <span
                  className={cn(
                    "block h-0.5 w-5 bg-current transition-all duration-300",
                    open && "translate-y-2 rotate-45",
                  )}
                />
                <span
                  className={cn(
                    "block h-0.5 w-5 bg-current transition-all duration-300",
                    open && "opacity-0",
                  )}
                />
                <span
                  className={cn(
                    "block h-0.5 w-5 bg-current transition-all duration-300",
                    open && "-translate-y-2 -rotate-45",
                  )}
                />
              </div>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="mx-4 mt-2 rounded-2xl glass-strong p-4 lg:hidden"
            aria-label="Mobile"
          >
            {links.map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * i }}
                className="block rounded-xl px-4 py-3 text-base font-medium text-cream transition-colors hover:bg-white/5 hover:text-gold-400"
              >
                {l.label}
              </motion.a>
            ))}
            <a
              href="#visit"
              onClick={() => setOpen(false)}
              className="mt-2 block rounded-xl bg-gold-500 px-4 py-3 text-center font-bold text-forest-950"
            >
              Visit Us →
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

import { Logo } from "./Logo";

const nav = [
  { label: "Fresh Picks", href: "#showcase" },
  { label: "Why Us", href: "#benefits" },
  { label: "Menu", href: "#menu" },
  { label: "Reviews", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

const socials = [
  {
    label: "Instagram",
    href: "https://instagram.com/newmilan.usa",
    icon: "M12 2.2c3.2 0 3.6 0 4.9.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.3.06-1.65.07-4.9.07s-3.6-.01-4.9-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.1 15.62 2.1 15.24 2.1 12s.01-3.58.07-4.85C2.32 3.92 3.84 2.4 7.1 2.25 8.4 2.2 8.8 2.2 12 2.2Zm0 3.7a6.1 6.1 0 1 0 0 12.2 6.1 6.1 0 0 0 0-12.2Zm0 2.2a3.9 3.9 0 1 1 0 7.8 3.9 3.9 0 0 1 0-7.8Zm6.35-2.5a1.42 1.42 0 1 1 0 2.85 1.42 1.42 0 0 1 0-2.85Z",
  },
  {
    label: "Facebook",
    href: "#",
    icon: "M13.5 21v-7h2.4l.36-2.8H13.5V9.4c0-.8.22-1.36 1.38-1.36h1.48V5.55c-.25-.03-1.13-.1-2.16-.1-2.14 0-3.6 1.3-3.6 3.7v2.05H8.2V14h2.4v7h2.9Z",
  },
  {
    label: "WhatsApp",
    href: "#",
    icon: "M12 2a10 10 0 0 0-8.7 14.9L2 22l5.2-1.36A10 10 0 1 0 12 2Zm0 2a8 8 0 1 1-4.06 14.9l-.29-.17-3.02.79.8-2.94-.19-.3A8 8 0 0 1 12 4Zm-3.1 4.2c-.2 0-.5.07-.76.36-.26.29-1 .97-1 2.37s1.02 2.75 1.16 2.94c.14.19 2 3.05 4.86 4.16 2.4.94 2.89.75 3.41.7.52-.05 1.68-.68 1.92-1.35.24-.66.24-1.23.17-1.35-.07-.12-.26-.19-.55-.33-.28-.14-1.68-.83-1.94-.92-.26-.1-.45-.14-.64.14-.19.28-.73.92-.9 1.11-.16.19-.33.21-.61.07a7.72 7.72 0 0 1-2.28-1.4 8.53 8.53 0 0 1-1.58-1.96c-.16-.28-.02-.44.13-.58.13-.13.28-.33.42-.5.14-.16.19-.28.28-.47.1-.19.05-.35-.02-.5-.07-.14-.63-1.53-.87-2.1-.23-.55-.46-.47-.63-.48l-.55-.01Z",
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-forest-950">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent"
      />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr] lg:gap-16">
          <div>
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream-dim">
              Your neighbourhood's favourite stop for fresh juice, barista
              coffee, tasty snacks and everyday grocery — served with a smile
              since 2015.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full glass text-cream-dim transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/40 hover:text-gold-400"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4.5 w-4.5"
                    aria-hidden
                  >
                    <path d={s.icon} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer">
            <h3 className="text-xs font-bold tracking-[0.25em] text-gold-400 uppercase">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5">
              {nav.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-cream-dim transition-colors duration-300 hover:text-gold-400"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-xs font-bold tracking-[0.25em] text-gold-400 uppercase">
              Visit Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-cream-dim">
              <li className="flex gap-2.5">
                <span aria-hidden>📍</span> 669 Graceland Ave, Des Plaines, IL
                60016, USA
              </li>
              <li className="flex gap-2.5">
                <span aria-hidden>🕖</span> Open daily · 7 AM — 10 PM
              </li>
              <li className="flex gap-2.5">
                <span aria-hidden>📞</span>
                <a
                  href="tel:+10000000000"
                  className="transition-colors hover:text-gold-400"
                >
                  +1 (000) 000-0000
                </a>
              </li>
              <li className="flex gap-2.5">
                <span aria-hidden>✉️</span>
                <a
                  href="mailto:hello@newmilan.shop"
                  className="transition-colors hover:text-gold-400"
                >
                  hello@newmilan.shop
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row">
          <p className="text-xs text-cream-dim">
            © {new Date().getFullYear()} New Milan. Brewed, pressed & packed
            with ❤️.
          </p>
          <p className="text-[11px] font-semibold tracking-[0.3em] text-cream-dim/70 uppercase">
            Juice · Coffee · Snacks · Grocery · Convenience
          </p>
        </div>
      </div>
    </footer>
  );
}

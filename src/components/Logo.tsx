import { cn } from "../utils/cn";

export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <a href="#top" aria-label="New Milan — home" className={cn("group inline-flex items-center gap-3", className)}>
      <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gold-500 text-forest-950 shadow-[0_4px_20px_rgba(242,194,48,0.35)] transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-105">
        {/* juice + coffee cup mark */}
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
          <path d="M5 8h6l-1 12a2 2 0 0 1-2 1.8H8A2 2 0 0 1 6 20L5 8Zm1.2-2 .5-2.7a1 1 0 0 1 1-.8h.6a1 1 0 0 1 1 .8L9.8 6H6.2Z" />
          <path d="M13 8h6l-.9 11.9a2 2 0 0 1-2 1.9h-.2a2 2 0 0 1-2-1.9L13 8Zm.4-2h5.2l.3-1.5a1 1 0 0 0-1-1.2h-3.8a1 1 0 0 0-1 1.2L13.4 6Z" opacity="0.75" />
        </svg>
      </span>
      <span className="leading-none">
        <span className="block text-[10px] font-bold tracking-[0.35em] text-gold-400">NEW</span>
        <span className="block font-display text-2xl font-semibold tracking-tight text-cream">
          MIL<span className="text-gold-500">A</span>N
        </span>
        {!compact && (
          <span className="mt-0.5 hidden text-[8px] font-semibold tracking-[0.28em] text-cream-dim/80 sm:block">
            JUICE · COFFEE · SNACKS · GROCERY
          </span>
        )}
      </span>
    </a>
  );
}

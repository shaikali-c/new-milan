import { SectionHeading, Stagger, StaggerItem } from "./Reveal";

const items = [
  {
    src: "https://images.pexels.com/photos/7656388/pexels-photo-7656388.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=700",
    tag: "Juice Bar",
    title: "Cold-pressed rainbows",
    sub: "Berry, mango, citrus & greens — pressed to order.",
    span: "lg:row-span-2",
    h: "h-72 sm:h-80 lg:h-full lg:min-h-[560px]",
  },
  {
    src: "https://images.pexels.com/photos/16052370/pexels-photo-16052370.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    tag: "Coffee Corner",
    title: "Slow mornings, fast espresso",
    sub: "Hot, iced or blended — crafted by real baristas.",
    span: "",
    h: "h-64 sm:h-72",
  },
  {
    src: "https://images.pexels.com/photos/33188113/pexels-photo-33188113.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    tag: "Snack Shelf",
    title: "Warm bakes, daily",
    sub: "Croissants, cookies & bites straight from the oven.",
    span: "",
    h: "h-64 sm:h-72",
  },
  {
    src: "https://images.pexels.com/photos/12963520/pexels-photo-12963520.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    tag: "Grocery Aisle",
    title: "Essentials, always in stock",
    sub: "Fresh fruit to pantry staples — grab & go.",
    span: "lg:col-span-2",
    h: "h-64 sm:h-72",
  },
];

export function Showcase() {
  return (
    <section id="showcase" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Fresh picks"
          title={
            <>
              A little tour of <em className="gold-text not-italic">what's waiting</em>
            </>
          }
          sub="Step inside — every corner of New Milan is stocked, styled and served with love."
        />

        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it) => (
            <StaggerItem key={it.title} className={it.span}>
              <figure className={`group relative overflow-hidden rounded-3xl border border-white/10 ${it.h}`}>
                <img
                  src={it.src}
                  alt={it.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/25 to-transparent transition-opacity duration-500" />
                <figcaption className="absolute inset-x-0 bottom-0 p-6">
                  <span className="inline-block rounded-full glass px-3 py-1 text-[11px] font-bold tracking-[0.18em] text-gold-400 uppercase">
                    {it.tag}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-semibold text-cream sm:text-2xl">{it.title}</h3>
                  <p className="mt-1 max-w-sm text-sm text-cream-dim opacity-0 translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                    {it.sub}
                  </p>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

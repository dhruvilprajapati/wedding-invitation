import { Ornament } from "@/components/decor/Ornament";
import { wedding } from "@/config/wedding";

export function Footer() {
  return (
    <footer className="relative border-t border-gold/10 bg-void px-6 py-12 text-center">
      <p className="font-script text-foil text-4xl">{wedding.couple.monogram}</p>
      <Ornament className="mx-auto mt-3 w-36 text-gold/50" />
      <p className="font-display mt-4 text-sm text-gold/70 italic">Happily ever after</p>
      <p className="mt-3 text-xs text-blush/50 sm:text-sm">Crafted with way too much love (and thoughts of ice cream). 💃🏻🍜🍦</p>
      <p className="label mt-3 text-[0.6rem] text-blush/35">{wedding.date.short}</p>
      <div className="mt-8 border-t border-gold/10 pt-6 text-xs text-blush/50">
        <p>
          Developed by <span className="text-gold/70">{wedding.credits.developer}</span>
        </p>
        <p className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <a className="hover:text-gold" href={`tel:${wedding.credits.phone}`}>
            {wedding.credits.phone}
          </a>
          <span aria-hidden className="text-gold/30">·</span>
          <a className="hover:text-gold" href={`mailto:${wedding.credits.email}`}>
            {wedding.credits.email}
          </a>
        </p>
      </div>
    </footer>
  );
}

import { Ornament } from "@/components/decor/Ornament";
import { wedding } from "@/config/wedding";

export function Footer() {
  return (
    <footer className="relative border-t border-gold/10 bg-void px-6 py-12 text-center">
      <p className="font-script text-foil text-4xl">{wedding.couple.monogram}</p>
      <Ornament className="mx-auto mt-3 w-36 text-gold/50" />
      <p lang="gu" className="font-gujarati mt-4 text-sm text-gold/70">
        શુભ લગ્ન
      </p>
      <p className="mt-3 text-xs text-blush/50 sm:text-sm">Crafted with way too much love (and thoughts of Manchurian). 💃🏻🍜🍦</p>
      <p className="label mt-3 text-[0.6rem] text-blush/35">{wedding.date.short}</p>
    </footer>
  );
}

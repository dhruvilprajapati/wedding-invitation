import { Diya } from "@/components/decor/Diya";
import { Mandala } from "@/components/decor/Mandala";
import { Petals } from "@/components/decor/Petals";
import { ShareButton } from "@/components/invitation/ShareButton";
import { Reveal } from "@/components/ui/Reveal";
import { wedding } from "@/config/wedding";

export function Blessings() {
  const { blessings, couple } = wedding;
  return (
    <section aria-labelledby="blessings-title" className="relative overflow-hidden bg-gradient-to-b from-void via-wine/60 to-void px-5 py-28 text-center sm:py-36">
      <Mandala className="text-gold/[0.06] animate-spin-slower pointer-events-none absolute top-1/2 left-1/2 w-[900px] max-w-none -translate-x-1/2 -translate-y-1/2" />
      <Petals count={10} />
      <Reveal className="relative mx-auto max-w-3xl">
        <div className="flex items-end justify-center gap-6 sm:gap-10" aria-hidden>
          {[0, 0.6, 1.2, 0.3, 0.9].map((d, i) => (
            <Diya key={i} delay={d} className={i === 2 ? "size-16 sm:size-20" : "size-11 sm:size-14"} />
          ))}
        </div>
        <h2 id="blessings-title" lang="gu" className="font-gujarati text-foil mt-10 text-3xl leading-snug font-semibold sm:text-5xl">
          {blessings.gujarati}
        </h2>
        <p className="label mt-4 text-blush/70">{blessings.translation}</p>
        <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed font-light text-blush/85">{blessings.body}</p>
        <p className="font-display mt-10 text-blush/70 italic">{blessings.signoff}</p>
        <p className="font-script text-rani mt-2 text-5xl sm:text-6xl">
          {couple.groom.first} &amp; {couple.bride.first}
        </p>
        <div className="mt-12 flex flex-col items-center gap-4">
          <ShareButton />
          <p className="label text-gold/70">{couple.hashtag}</p>
        </div>
      </Reveal>
    </section>
  );
}

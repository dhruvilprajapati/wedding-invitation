import { Ornament } from "@/components/decor/Ornament";
import { Reveal } from "@/components/ui/Reveal";

type Props = {
  eyebrow: string;
  title: string;
  intro?: string;
  id?: string;
};

export function SectionHeading({ eyebrow, title, intro, id }: Props) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <p className="label text-gold/80">{eyebrow}</p>
      <h2 id={id} className="font-display text-foil mt-4 text-4xl font-semibold italic leading-tight sm:text-5xl md:text-6xl">
        {title}
      </h2>
      <Ornament className="mx-auto mt-6 w-44 text-gold/70" />
      {intro && <p className="mt-6 text-base leading-relaxed font-light text-blush/80 sm:text-lg">{intro}</p>}
    </Reveal>
  );
}

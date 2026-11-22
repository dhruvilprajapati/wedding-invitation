import type { ReactNode } from "react";
import { cn } from "@/lib/format";

type Props = {
  id: string;
  labelledBy: string;
  tone?: "void" | "plum" | "festive";
  className?: string;
  children: ReactNode;
};

const tones = {
  void: "bg-void",
  plum: "bg-gradient-to-b from-void via-plum/70 to-void",
  festive: "bg-gradient-to-b from-void via-wine/50 to-void",
};

export function Section({ id, labelledBy, tone = "void", className, children }: Props) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32", tones[tone], className)}>
      {tone === "festive" && <div aria-hidden className="bg-bandhani pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />}
      <div className="relative mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

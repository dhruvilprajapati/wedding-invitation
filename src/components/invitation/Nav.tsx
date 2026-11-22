"use client";

import { AnimatePresence, useMotionValueEvent, useScroll } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useState } from "react";
import { useInvitation } from "@/components/providers/InvitationProvider";
import { wedding } from "@/config/wedding";
import { cn } from "@/lib/format";

const LINKS = [
  { href: "#story", label: "Our Story" },
  { href: "#celebrations", label: "Rasams" },
  { href: "#venue", label: "Venues" },
];

export function Nav() {
  const { opened } = useInvitation();
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > window.innerHeight * 0.6));

  // Highlight the section currently on screen
  useEffect(() => {
    const ids = LINKS.map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const show = opened && (visible || menu);

  return (
    <AnimatePresence>
      {show && (
        <m.nav
          aria-label="Main"
          className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4"
          initial={{ y: -90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -90, opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="glass mx-auto flex max-w-5xl items-center justify-between rounded-full bg-night/70 py-2 pr-2 pl-5">
            <a href="#top" className="font-script text-foil text-2xl" aria-label="Back to top">
              {wedding.couple.monogram}
            </a>
            <ul className="hidden items-center gap-1 md:flex">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    aria-current={active === l.href.slice(1) ? "true" : undefined}
                    className={cn(
                      "font-label rounded-full px-4 py-2 text-xs tracking-[0.18em] uppercase transition",
                      active === l.href.slice(1) ? "bg-gold/10 text-gold" : "text-blush/70 hover:text-cream",
                    )}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-2">
              <a href="#venue" className="btn-gold !px-5 !py-2.5" onClick={() => setMenu(false)}>
                Directions
              </a>
              <button
                type="button"
                className="grid size-10 place-items-center rounded-full text-gold md:hidden"
                aria-label={menu ? "Close menu" : "Open menu"}
                aria-expanded={menu}
                aria-controls="mobile-menu"
                onClick={() => setMenu((v) => !v)}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                  {menu ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M7 16h13" />}
                </svg>
              </button>
            </div>
          </div>
          <AnimatePresence>
            {menu && (
              <m.ul
                id="mobile-menu"
                className="glass mx-auto mt-2 flex max-w-5xl flex-col rounded-3xl bg-night/90 p-3 md:hidden"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                {LINKS.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} onClick={() => setMenu(false)} className="font-display block rounded-2xl px-4 py-3 text-lg text-cream hover:bg-gold/10">
                      {l.label}
                    </a>
                  </li>
                ))}
              </m.ul>
            )}
          </AnimatePresence>
        </m.nav>
      )}
    </AnimatePresence>
  );
}

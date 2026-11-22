"use client";

import * as m from "motion/react-m";
import { useEffect, useRef, useState } from "react";
import { useInvitation } from "@/components/providers/InvitationProvider";
import { wedding } from "@/config/wedding";

/** Floating play/pause for background music. Renders nothing unless `wedding.music.src` is set. */
export function MusicToggle() {
  const { opened } = useInvitation();
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const src = wedding.music.src;

  // Breaking the seal is a user gesture, so browsers allow playback to start right then.
  useEffect(() => {
    if (!src) return;
    const start = () => {
      const a = audioRef.current;
      if (!a) return;
      a.volume = 0.5;
      a.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    };
    window.addEventListener("invitation:seal-broken", start);
    return () => window.removeEventListener("invitation:seal-broken", start);
  }, [src]);

  if (!src) return null;

  function toggle() {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) a.play().then(() => setPlaying(true)).catch(() => {});
    else {
      a.pause();
      setPlaying(false);
    }
  }

  return (
    <>
      <audio ref={audioRef} src={src} loop preload="none" />
      {opened && (
        <m.button
          type="button"
          onClick={toggle}
          aria-label={playing ? `Pause ${wedding.music.title}` : `Play ${wedding.music.title}`}
          aria-pressed={playing}
          className="glass fixed right-4 bottom-4 z-50 grid size-12 place-items-center rounded-full bg-night/70 text-gold sm:right-6 sm:bottom-6"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.5, type: "spring" }}
        >
          <span className="flex h-4 items-end gap-[3px]" aria-hidden>
            {[0.9, 0.5, 1, 0.7].map((h, i) => (
              <m.span
                key={i}
                className="w-[3px] rounded-full bg-current"
                animate={playing ? { height: ["30%", `${h * 100}%`, "40%", "100%", "30%"] } : { height: "30%" }}
                transition={playing ? { duration: 1.1 + i * 0.15, repeat: Infinity, ease: "easeInOut" } : { duration: 0.3 }}
              />
            ))}
          </span>
        </m.button>
      )}
    </>
  );
}

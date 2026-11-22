"use client";

import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

type InvitationState = {
  /** True once the guest has broken the seal (or returned in the same session) */
  opened: boolean;
  open: () => void;
  /** Personalised name from `?to=` in the share link, e.g. ?to=The%20Shah%20Family */
  guestName: string | null;
};

const InvitationContext = createContext<InvitationState | null>(null);
const SESSION_KEY = "invitation-opened";

export function InvitationProvider({ children }: { children: ReactNode }) {
  const [opened, setOpened] = useState(false);
  const [guestName, setGuestName] = useState<string | null>(null);

  useEffect(() => {
    const to = new URLSearchParams(window.location.search).get("to")?.trim();
    // Reading browser-only state after hydration keeps the page fully static.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (to) setGuestName(to.slice(0, 60));
    try {
      if (sessionStorage.getItem(SESSION_KEY)) setOpened(true);
    } catch {
      /* storage unavailable — show the envelope */
    }
  }, []);

  const open = useCallback(() => {
    setOpened(true);
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo(() => ({ opened, open, guestName }), [opened, open, guestName]);

  return (
    <InvitationContext.Provider value={value}>
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </LazyMotion>
    </InvitationContext.Provider>
  );
}

export function useInvitation() {
  const ctx = useContext(InvitationContext);
  if (!ctx) throw new Error("useInvitation must be used inside <InvitationProvider>");
  return ctx;
}

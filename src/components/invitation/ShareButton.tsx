"use client";

import { useState } from "react";
import { wedding } from "@/config/wedding";
import { coupleTitle } from "@/lib/format";

export function ShareButton({ className = "btn-gold" }: { className?: string }) {
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = window.location.origin + window.location.pathname;
    const data = { title: `${coupleTitle()} · Wedding Invitation`, text: `You're invited to ${coupleTitle()}'s wedding on ${wedding.date.display} 💍`, url };
    try {
      if (navigator.share) {
        await navigator.share(data);
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      /* user dismissed the share sheet */
    }
  }

  return (
    <button type="button" onClick={share} className={className} aria-live="polite">
      {copied ? "Link copied ✓" : "Share the invitation"}
    </button>
  );
}

import { ImageResponse } from "next/og";
import { wedding } from "@/config/wedding";

export const alt = `${wedding.couple.groom.first} & ${wedding.couple.bride.first} · Wedding Invitation`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Fetches a Google Font as TTF for Satori; falls back to the default font if offline. */
async function loadFont(family: string, text: string) {
  try {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${family}&text=${encodeURIComponent(text)}`)).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    return await (await fetch(url)).arrayBuffer();
  } catch {
    return null;
  }
}

export default async function Image() {
  const { groom, bride } = wedding.couple;
  const names = `${groom.first} & ${bride.first}`;
  const small = `YOU ARE INVITED TO THE WEDDING OF ${wedding.date.short} ${wedding.date.display.toUpperCase()}`;
  const [display, label] = await Promise.all([loadFont("Playfair+Display:ital,wght@1,600", names), loadFont("Marcellus", small)]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "radial-gradient(ellipse at 50% 40%, #4a0a33 0%, #1a0313 60%, #14020e 100%)",
          color: "#fff3e9",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", inset: 28, border: "1.5px solid rgba(255,207,112,0.45)", borderRadius: 28, display: "flex" }} />
        <div style={{ position: "absolute", inset: 40, border: "1px solid rgba(255,207,112,0.2)", borderRadius: 20, display: "flex" }} />
        <div style={{ fontFamily: "Label", fontSize: 26, letterSpacing: 10, color: "#ffcf70" }}>YOU ARE INVITED TO THE WEDDING OF</div>
        <div
          style={{
            fontFamily: "Display",
            fontStyle: "italic",
            fontSize: 132,
            marginTop: 24,
            backgroundImage: "linear-gradient(100deg, #c9973f, #ffe9b0 35%, #ffcf70 55%, #ff9fc7 100%)",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          {names}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 24 }}>
          <div style={{ width: 120, height: 1, background: "rgba(255,207,112,0.6)" }} />
          <div style={{ fontFamily: "Label", fontSize: 40, letterSpacing: 14, color: "#ffe9b0" }}>{wedding.date.short}</div>
          <div style={{ width: 120, height: 1, background: "rgba(255,207,112,0.6)" }} />
        </div>
        <div style={{ fontFamily: "Label", fontSize: 24, letterSpacing: 6, marginTop: 20, color: "#ffc6de" }}>{wedding.date.display.toUpperCase()}</div>
      </div>
    ),
    {
      ...size,
      fonts: [
        ...(display ? [{ name: "Display", data: display, style: "italic" as const, weight: 600 as const }] : []),
        ...(label ? [{ name: "Label", data: label, style: "normal" as const, weight: 400 as const }] : []),
      ],
    },
  );
}

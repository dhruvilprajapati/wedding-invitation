import type { MetadataRoute } from "next";
import { coupleTitle } from "@/lib/format";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${coupleTitle()} · Wedding`,
    short_name: coupleTitle(),
    start_url: "/",
    display: "standalone",
    background_color: "#14020e",
    theme_color: "#14020e",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}

import type { Metadata, Viewport } from "next";
import { Marcellus, Noto_Serif_Gujarati, Pinyon_Script, Playfair_Display, Poppins } from "next/font/google";
import { wedding } from "@/config/wedding";
import { coupleTitle } from "@/lib/format";
import "./globals.css";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", style: ["normal", "italic"], display: "swap" });
const marcellus = Marcellus({ subsets: ["latin"], weight: "400", variable: "--font-marcellus", display: "swap" });
const pinyon = Pinyon_Script({ subsets: ["latin"], weight: "400", variable: "--font-pinyon", display: "swap" });
const poppins = Poppins({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--font-poppins", display: "swap" });
const gujarati = Noto_Serif_Gujarati({ subsets: ["gujarati"], weight: ["400", "600"], variable: "--font-gujarati-face", display: "swap", preload: false });

const title = `${coupleTitle()} · Wedding Invitation`;
const description = `You are warmly invited to celebrate the wedding of ${coupleTitle()} on ${wedding.date.display}. Find every rasam, time and venue here.`;

export const metadata: Metadata = {
  metadataBase: new URL(wedding.siteUrl),
  title,
  description,
  applicationName: `${coupleTitle()} Wedding`,
  keywords: ["wedding invitation", wedding.couple.groom.first, wedding.couple.bride.first, "Gujarati wedding", "Garba", wedding.couple.hashtag],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: `You're invited · ${coupleTitle()}`,
    description,
    siteName: `${coupleTitle()} Wedding`,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: `You're invited · ${coupleTitle()}`, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#14020e",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: `Wedding of ${coupleTitle()}`,
  startDate: wedding.date.iso,
  endDate: wedding.date.iso,
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  description,
  url: wedding.siteUrl,
  location: { "@type": "Place", name: wedding.venues.wedding.name, address: wedding.venues.wedding.address },
  organizer: [
    { "@type": "Person", name: wedding.couple.groom.full },
    { "@type": "Person", name: wedding.couple.bride.full },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${playfair.variable} ${marcellus.variable} ${pinyon.variable} ${poppins.variable} ${gujarati.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        {children}
      </body>
    </html>
  );
}

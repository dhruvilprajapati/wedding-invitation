import { Blessings } from "@/components/invitation/Blessings";
import { Countdown } from "@/components/invitation/Countdown";
import { EnvelopeGate } from "@/components/invitation/EnvelopeGate";
import { Events } from "@/components/invitation/Events";
import { Footer } from "@/components/invitation/Footer";
import { Hero } from "@/components/invitation/Hero";
import { MusicToggle } from "@/components/invitation/MusicToggle";
import { Nav } from "@/components/invitation/Nav";
import { Story } from "@/components/invitation/Story";
import { Venue } from "@/components/invitation/Venue";
import { InvitationProvider } from "@/components/providers/InvitationProvider";

export default function Home() {
  return (
    <InvitationProvider>
      <noscript>
        <style>{`.envelope-gate{display:none!important}`}</style>
      </noscript>
      <a href="#story" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-night">
        Skip to content
      </a>
      <EnvelopeGate />
      <Nav />
      <div className="bg-grain">
        <Hero />
        <main>
          <Countdown />
          <Story />
          <Events />
          <Venue />
          <Blessings />
        </main>
        <Footer />
      </div>
      <MusicToggle />
    </InvitationProvider>
  );
}

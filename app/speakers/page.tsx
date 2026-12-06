import type { Metadata } from "next";
import SiteNav from "@/components/layout/SiteNav";
import SiteFooter from "@/components/layout/SiteFooter";
import StayConnectedBand from "@/components/layout/StayConnectedBand";
import SpeakersHero from "@/components/sections/speakers/SpeakersHero";
import SpeakerGrid from "@/components/sections/speakers/SpeakerGrid";

export const metadata: Metadata = {
  title: "Speakers | Blockchain & Crypto Conference Ghana (BCCG) 2026",
  description:
    "The keynote speakers, panellists, facilitators and startup founders on stage at BCCG 2026, Accra, 11 December 2026.",
};

export default function SpeakersPage() {
  return (
    <>
      <div className="relative pt-2">
        <SpeakersHero />
        <SiteNav />
      </div>
      <SpeakerGrid />
      <StayConnectedBand />
      <SiteFooter />
    </>
  );
}

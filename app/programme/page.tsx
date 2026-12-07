import type { Metadata } from "next";
import SiteNav from "@/components/layout/SiteNav";
import SiteFooter from "@/components/layout/SiteFooter";
import StayConnectedBand from "@/components/layout/StayConnectedBand";
import ProgrammeHero from "@/components/sections/programme/ProgrammeHero";
import ProgrammeTimeline from "@/components/sections/programme/ProgrammeTimeline";

export const metadata: Metadata = {
  title: "Programme | Blockchain & Crypto Conference Ghana (BCCG) 2026",
  description:
    "The full BCCG 2026 programme for Friday 11 December 2026 at Ghana Shippers' House, Accra: keynotes, panels, startup spotlights, workshops and masterclasses.",
};

export default function ProgrammePage() {
  return (
    <>
      <div className="relative pt-2">
        <ProgrammeHero />
        <SiteNav />
      </div>
      <ProgrammeTimeline />
      <StayConnectedBand />
      <SiteFooter />
    </>
  );
}

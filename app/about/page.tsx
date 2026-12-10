import type { Metadata } from "next";
import SiteNav from "@/components/layout/SiteNav";
import SiteFooter from "@/components/layout/SiteFooter";
import StayConnectedBand from "@/components/layout/StayConnectedBand";
import AboutHero from "@/components/sections/about/AboutHero";
import AtAGlance from "@/components/sections/about/AtAGlance";
import ConvenedBy from "@/components/sections/about/ConvenedBy";

export const metadata: Metadata = {
  title: "About | Blockchain & Crypto Conference Ghana (BCCG) 2026",
  description:
    "BCCG is convened by The Builders Circle Ghana — developing ecosystem infrastructure that connects communities, protocols, institutions and talent.",
};

export default function AboutPage() {
  return (
    <>
      <div className="relative pt-2">
        <AboutHero />
        <SiteNav />
      </div>
      <AtAGlance />
      <ConvenedBy />
      <StayConnectedBand />
      <SiteFooter />
    </>
  );
}

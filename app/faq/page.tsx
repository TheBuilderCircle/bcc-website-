import type { Metadata } from "next";
import SiteNav from "@/components/layout/SiteNav";
import SiteFooter from "@/components/layout/SiteFooter";
import StayConnectedBand from "@/components/layout/StayConnectedBand";
import HighlightedWord from "@/components/ui/HighlightedWord";
import PageHero from "@/components/sections/legal/PageHero";
import FaqList from "@/components/sections/legal/FaqList";
import { faqGroups } from "@/lib/legal";

export const metadata: Metadata = {
  title: "FAQ | Blockchain & Crypto Conference Ghana (BCCG) 2026",
  description:
    "Answers to common questions about BCCG 2026: dates, venue, free registration, speaking, partnering, volunteering and how your information is used.",
};

export default function FaqPage() {
  return (
    <>
      <div className="relative pt-2">
        <PageHero
          title={
            <>
              Frequently asked <HighlightedWord tone="blue">questions</HighlightedWord>
            </>
          }
          intro="Everything you need to know about registering for and taking part in BCCG 2026."
        />
        <SiteNav />
      </div>
      <FaqList groups={faqGroups} />
      <StayConnectedBand />
      <SiteFooter />
    </>
  );
}

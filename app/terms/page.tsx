import type { Metadata } from "next";
import SiteNav from "@/components/layout/SiteNav";
import SiteFooter from "@/components/layout/SiteFooter";
import HighlightedWord from "@/components/ui/HighlightedWord";
import PageHero from "@/components/sections/legal/PageHero";
import LegalDocument from "@/components/sections/legal/LegalDocument";
import { operator, termsIntro, termsSections } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Terms of Service | Blockchain & Crypto Conference Ghana (BCCG) 2026",
  description:
    "The terms that apply to using the BCCG website and to registering for or attending Blockchain & Crypto Conference Ghana 2026, convened by The Builders Circle Ghana.",
};

export default function TermsPage() {
  return (
    <>
      <div className="relative pt-2">
        <PageHero
          title={
            <>
              Terms of <HighlightedWord tone="blue">Service</HighlightedWord>
            </>
          }
          intro="The ground rules for using this website and taking part in BCCG 2026."
        />
        <SiteNav />
      </div>
      <LegalDocument updated={operator.updated} intro={termsIntro} sections={termsSections} />
      <SiteFooter />
    </>
  );
}

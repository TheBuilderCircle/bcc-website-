import type { Metadata } from "next";
import SiteNav from "@/components/layout/SiteNav";
import SiteFooter from "@/components/layout/SiteFooter";
import HighlightedWord from "@/components/ui/HighlightedWord";
import PageHero from "@/components/sections/legal/PageHero";
import LegalDocument from "@/components/sections/legal/LegalDocument";
import { operator, privacyIntro, privacySections } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Privacy Policy | Blockchain & Crypto Conference Ghana (BCCG) 2026",
  description:
    "What personal information the BCCG website collects, how The Builders Circle Ghana uses and protects it, and your rights under Ghana's Data Protection Act, 2012 (Act 843).",
};

export default function PrivacyPage() {
  return (
    <>
      <div className="relative pt-2">
        <PageHero
          title={
            <>
              Privacy <HighlightedWord tone="blue">Policy</HighlightedWord>
            </>
          }
          intro="What we collect, why we collect it, and the choices you have."
        />
        <SiteNav />
      </div>
      <LegalDocument updated={operator.updated} intro={privacyIntro} sections={privacySections} />
      <SiteFooter />
    </>
  );
}

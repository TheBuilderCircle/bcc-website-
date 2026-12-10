import type { Metadata } from "next";
import SiteNav from "@/components/layout/SiteNav";
import SiteFooter from "@/components/layout/SiteFooter";
import StayConnectedBand from "@/components/layout/StayConnectedBand";
import HighlightedWord from "@/components/ui/HighlightedWord";
import PageHero from "@/components/sections/legal/PageHero";
import ContactDetails from "@/components/sections/legal/ContactDetails";

export const metadata: Metadata = {
  title: "Contact | Blockchain & Crypto Conference Ghana (BCCG) 2026",
  description:
    "Contact the BCCG team at The Builders Circle Ghana: email, organiser details, event venue and social channels.",
};

export default function ContactPage() {
  return (
    <>
      <div className="relative pt-2">
        <PageHero
          title={
            <>
              Get in <HighlightedWord tone="blue">touch</HighlightedWord>
            </>
          }
          intro="Questions about BCCG 2026, partnerships or your information? We would love to hear from you."
        />
        <SiteNav />
      </div>
      <ContactDetails />
      <StayConnectedBand />
      <SiteFooter />
    </>
  );
}

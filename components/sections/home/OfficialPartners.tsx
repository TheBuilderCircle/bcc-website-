import Link from "next/link";
import PartnerTile from "@/components/ui/PartnerTile";
import { officialGroup } from "@/lib/content";

/** The official sponsors and partners, straight after the date card on the home page.
 * Each tile opens the partner's details; the role (Official Sponsor, Official Partner...)
 * sits under the logo. */
export default function OfficialPartners() {
  return (
    <div className="relative mx-auto mt-20 max-w-[1152px] px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-3">
          <span className="font-space-grotesk text-sm font-medium uppercase tracking-widest text-ink-card">
            {officialGroup.title}
          </span>
          <h2 className="font-space-grotesk text-experience-title leading-tight font-medium text-ink-strong">
            Backing BCCG 2026.
          </h2>
        </div>
        <Link
          href="/partners"
          className="font-space-grotesk text-md-tight font-medium text-accent-chip-text hover:text-accent-hover"
        >
          View all partners &rarr;
        </Link>
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {officialGroup.partners.map((partner) => (
          <PartnerTile
            key={partner.name}
            partner={partner}
            caption={partner.type}
            sizes="(min-width: 1024px) 280px, 50vw"
            className="h-44 w-full sm:h-48"
          />
        ))}
      </ul>
    </div>
  );
}

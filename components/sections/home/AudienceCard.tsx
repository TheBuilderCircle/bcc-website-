/* eslint-disable @next/next/no-img-element */
import type { AudienceCard as AudienceCardType } from "@/lib/content";

const iconSrc: Record<AudienceCardType["icon"], string> = {
  gov: "/svg/icons/icon-gov.svg",
  chart: "/svg/icons/icon-chart.svg",
  cube: "/svg/icons/icon-cube.svg",
  person: "/svg/icons/icon-person.svg",
  capital: "/svg/icons/icon-capital.svg",
  search: "/svg/icons/icon-search.svg",
};

/** One audience group. All cards share the same frosted-glass look so the grid
 * reads as one set, rather than alternating light and dark. */
export default function AudienceCard({ card }: { card: AudienceCardType }) {
  return (
    <div className="flex flex-col items-start gap-5 rounded-panel border border-white/10 bg-white/[0.06] p-8 backdrop-blur-md transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.1]">
      <div className="flex h-11 w-11 items-center justify-center rounded-pill bg-accent">
        {/* The icon files are black; invert them to white on the blue disc. */}
        <img src={iconSrc[card.icon]} alt="" aria-hidden className="h-6 w-6 brightness-0 invert" />
      </div>
      <div className="flex flex-col items-start gap-3">
        <h3 className="font-space-grotesk text-audience-title font-bold text-white">
          {card.title}
        </h3>
        <p className="max-w-[392px] font-body text-base leading-relaxed text-muted-serif">
          {card.body}
        </p>
      </div>
    </div>
  );
}

import type { ReactNode } from "react";
import BlurredBlob from "@/components/ui/BlurredBlob";

/** The dark rounded hero used by the About and Register pages, shortened for
 * text pages. Place the page's <SiteNav /> after it. */
export default function PageHero({ title, intro }: { title: ReactNode; intro: string }) {
  return (
    <div className="relative mx-2 overflow-hidden rounded-panel bg-ink">
      <BlurredBlob
        src="/svg/decorative/blob-1.svg"
        className="-left-[120px] -top-[160px] h-[520px] w-[620px] -rotate-12"
      />
      <BlurredBlob
        src="/svg/decorative/blob-2.svg"
        className="-right-[160px] -top-[120px] h-[560px] w-[660px] rotate-12"
      />
      <div className="relative flex flex-col items-center gap-5 px-6 pt-[200px] pb-20 text-center">
        <h1 className="max-w-[760px] font-space-grotesk text-hero font-medium text-white">
          {title}
        </h1>
        <p className="max-w-[560px] font-body text-base leading-relaxed text-muted">{intro}</p>
      </div>
    </div>
  );
}

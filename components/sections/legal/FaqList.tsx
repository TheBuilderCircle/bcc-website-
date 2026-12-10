import Inline from "@/components/sections/legal/Inline";
import type { FaqGroup } from "@/lib/legal";

/** FAQ groups as native <details> accordions: they work without JavaScript and
 * are keyboard and screen-reader friendly. The answers are always in the page
 * HTML, so they can be read by search engines too. */
export default function FaqList({ groups }: { groups: FaqGroup[] }) {
  return (
    <section className="bg-page py-20">
      <div className="mx-auto flex max-w-[820px] flex-col gap-14 px-6">
        {groups.map((group) => (
          <div key={group.title}>
            <h2 className="font-space-grotesk text-experience-title leading-tight font-medium text-ink-strong">
              {group.title}
            </h2>
            <div className="mt-5 flex flex-col gap-3">
              {group.items.map((item) => (
                <details key={item.q} className="group rounded-panel bg-card-light">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-panel px-6 py-5 font-space-grotesk text-partner-item-title font-medium text-ink-strong focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none [&::-webkit-details-marker]:hidden">
                    <span>{item.q}</span>
                    <span
                      aria-hidden
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-pill bg-accent text-base leading-none text-white transition-transform duration-200 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <div className="flex flex-col gap-3 px-6 pb-6 font-body text-base leading-7 text-muted-on-light">
                    {item.a.map((para) => (
                      <p key={para}>
                        <Inline text={para} />
                      </p>
                    ))}
                  </div>
                </details>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

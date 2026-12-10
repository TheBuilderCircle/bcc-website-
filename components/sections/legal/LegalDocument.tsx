import Inline from "@/components/sections/legal/Inline";
import type { LegalSection } from "@/lib/legal";

/** A long-form legal page body: last-updated line, intro, a contents list and
 * numbered sections that can be linked to. */
export default function LegalDocument({
  updated,
  intro,
  sections,
}: {
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <section className="bg-page py-20">
      <div className="mx-auto max-w-[820px] px-6">
        <p className="font-body text-sm text-muted-on-light">Last updated: {updated}</p>
        <p className="pt-4 font-body text-base leading-7 text-muted-on-light">{intro}</p>

        <nav
          aria-label="On this page"
          className="mt-10 rounded-panel bg-card-light p-6 sm:p-8"
        >
          <h2 className="font-space-grotesk text-md-tight font-medium text-ink-strong">
            In this document
          </h2>
          <ol className="mt-4 grid list-inside list-decimal gap-x-8 gap-y-2 font-body text-base text-muted-on-light sm:grid-cols-2">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="hover:text-accent-hover hover:underline">
                  {s.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-12 flex flex-col gap-12">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="scroll-mt-24">
              <h2 className="font-space-grotesk text-experience-title leading-tight font-medium text-ink-strong">
                {i + 1}. {s.heading}
              </h2>
              <div className="mt-4 flex flex-col gap-4 font-body text-base leading-7 text-muted-on-light">
                {s.blocks.map((b, j) =>
                  "p" in b ? (
                    <p key={j}>
                      <Inline text={b.p} />
                    </p>
                  ) : (
                    <ul key={j} className="flex list-disc flex-col gap-2 pl-6">
                      {b.ul.map((item) => (
                        <li key={item}>
                          <Inline text={item} />
                        </li>
                      ))}
                    </ul>
                  ),
                )}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}

import { partnerGroups, speakerGroups } from "@/lib/content";

const speakerCount = speakerGroups.reduce((n, g) => n + g.speakers.length, 0);
const partnerCount = partnerGroups.reduce((n, g) => n + g.partners.length, 0);

const stats = [
  { value: "11 Dec", label: "2026" },
  { value: "Accra", label: "Ghana Shippers Authority" },
  { value: String(speakerCount), label: "Speakers and hosts" },
  { value: String(partnerCount), label: "Sponsors and partners" },
];

export default function AtAGlance() {
  return (
    <section className="bg-page pt-20">
      <dl className="mx-auto grid max-w-[1027px] grid-cols-2 gap-y-8 px-6 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center gap-1 text-center lg:border-l lg:border-ink-strong/10 lg:first:border-l-0"
          >
            <dt className="order-2 font-body text-sm text-muted-on-light">{stat.label}</dt>
            <dd className="font-space-grotesk text-section font-medium text-ink-strong">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

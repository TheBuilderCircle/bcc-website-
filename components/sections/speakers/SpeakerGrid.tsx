import SpeakerCard from "@/components/ui/SpeakerCard";
import { speakerGroups } from "@/lib/content";

export default function SpeakerGrid() {
  return (
    <section id="speakers" className="relative bg-page px-6 pt-20 pb-24">
      <div className="mx-auto flex max-w-[1152px] flex-col gap-16">
        {speakerGroups.map((group) => (
          <div key={group.title}>
            <h2 className="font-space-grotesk text-sm font-medium uppercase tracking-widest text-ink-card">
              {group.title}
            </h2>
            <ul className="mt-6 flex flex-wrap justify-center gap-x-4 gap-y-10">
              {group.speakers.map((speaker) => (
                <SpeakerCard key={speaker.name} speaker={speaker} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

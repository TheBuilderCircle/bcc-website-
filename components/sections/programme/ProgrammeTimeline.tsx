import { programme, quietKinds, type ProgrammeSegment } from "@/lib/programme";

function Rows({ rows }: { rows: NonNullable<ProgrammeSegment["rows"]> }) {
  return (
    <ul className="mt-5 flex flex-col divide-y divide-hairline/60 border-t border-hairline/60">
      {rows.map((row) => (
        <li key={`${row.time}-${row.text}`} className="flex gap-4 py-3">
          {row.time && (
            <span className="w-11 shrink-0 pt-0.5 font-space-grotesk text-sm font-medium text-accent-chip-text">
              {row.time}
            </span>
          )}
          <div className="flex flex-col gap-0.5">
            <span className="font-body text-base leading-snug text-ink-strong">{row.text}</span>
            {row.who && (
              <span className="font-body text-partner-body leading-snug text-muted-on-light">
                {row.who}
              </span>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

function Tracks({ tracks }: { tracks: NonNullable<ProgrammeSegment["tracks"]> }) {
  return (
    <div className="mt-5 grid gap-3 sm:grid-cols-2">
      {tracks.map((track) => (
        <div key={track.label} className="rounded-control bg-page p-5">
          <span className="font-space-grotesk text-xs font-medium uppercase tracking-widest text-accent-chip-text">
            {track.label}
          </span>
          <h4 className="mt-2 font-space-grotesk text-lg leading-snug font-medium text-ink-strong">
            {track.title}
          </h4>
          {track.detail && (
            <p className="mt-1 font-body text-partner-body leading-snug text-muted-on-light">
              {track.detail}
            </p>
          )}
          <p className="mt-3 font-body text-base leading-snug text-ink-strong">{track.who}</p>
        </div>
      ))}
    </div>
  );
}

function Segment({ segment }: { segment: ProgrammeSegment }) {
  const quiet = quietKinds.includes(segment.kind);
  return (
    <li className="relative grid grid-cols-[72px_28px_1fr] sm:grid-cols-[132px_40px_1fr]">
      {/* Time column */}
      <div className="pt-6 text-right">
        <div className="font-space-grotesk text-base font-medium text-ink-strong sm:text-lg">
          {segment.start}
        </div>
        <div className="font-body text-sm text-muted-on-light">to {segment.end}</div>
      </div>

      {/* Rail dot, sitting on the vertical line that runs through the list */}
      <span
        aria-hidden
        className={`absolute top-[31px] left-[86px] z-10 h-3 w-3 -translate-x-1/2 rounded-pill ring-4 ring-page sm:left-[152px] ${
          quiet ? "bg-hairline" : "bg-accent"
        }`}
      />

      <div
        className={`col-start-3 rounded-panel p-6 sm:p-8 ${
          quiet
            ? "border border-dashed border-hairline bg-transparent"
            : "bg-card-light shadow-sm shadow-black/5"
        }`}
      >
        <span
          className={`inline-flex rounded-pill px-3 py-1 font-space-grotesk text-xs font-medium ${
            quiet ? "bg-ink/5 text-muted-on-light" : "bg-accent-tint/20 text-accent-chip-text"
          }`}
        >
          {segment.kind}
        </span>
        <h3 className="mt-3 font-space-grotesk text-audience-title font-medium text-ink-strong">
          {segment.title}
        </h3>
        {segment.topic && (
          <p className="mt-2 font-playfair text-md-tight italic !leading-snug text-accent">
            {segment.topic}
          </p>
        )}
        {segment.summary && (
          <p className="mt-2 max-w-[560px] font-body text-base leading-relaxed text-muted-on-light">
            {segment.summary}
          </p>
        )}
        {segment.rows && <Rows rows={segment.rows} />}
        {segment.tracks && <Tracks tracks={segment.tracks} />}
      </div>
    </li>
  );
}

export default function ProgrammeTimeline() {
  return (
    <section id="programme" className="relative bg-page px-4 pt-20 pb-24 sm:px-6">
      <div className="mx-auto max-w-[960px]">
        <ol className="relative flex flex-col gap-5 before:absolute before:top-2 before:bottom-2 before:left-[86px] before:w-px before:bg-hairline sm:before:left-[152px]">
          {programme.map((segment) => (
            <Segment key={segment.start + segment.title} segment={segment} />
          ))}
        </ol>
        <p className="mt-12 text-center font-body text-partner-body text-muted-on-light">
          The programme may change. We update this page as speakers and sessions are confirmed.
        </p>
      </div>
    </section>
  );
}

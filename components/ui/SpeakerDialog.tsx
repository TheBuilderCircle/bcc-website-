/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useId, useRef } from "react";
import Pill from "@/components/ui/Pill";
import { speakerPhotoStyle } from "@/lib/speaker-framing";
import type { Speaker } from "@/lib/content";

/** Modal card with a speaker's photo, role, session and topic. Opens itself as a
 * native modal <dialog> on mount (Esc, focus trap and focus return come from the
 * browser) and tells its parent when it closes. */
export default function SpeakerDialog({
  speaker,
  onClose,
}: {
  speaker: Speaker;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[720px] overflow-y-auto overscroll-contain rounded-panel bg-card-light p-0 text-ink-strong backdrop:bg-black/70 backdrop:backdrop-blur-sm"
    >
      <div className="relative flex flex-col gap-6 p-5 sm:flex-row sm:p-8">
        <button
          type="button"
          aria-label="Close"
          onClick={() => ref.current?.close()}
          className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-pill bg-ink/80 text-white backdrop-blur hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:top-6 sm:right-6"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
            <path d="M1 1L13 13M13 1L1 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>

        <div className="relative mx-auto aspect-[4/5] w-full max-w-[260px] shrink-0 overflow-hidden rounded-panel bg-gradient-to-b from-ink-card to-ink sm:mx-0 sm:w-[260px]">
          <img src={speaker.src} alt="" style={speakerPhotoStyle(speaker.src, speaker.image)} />
        </div>

        <div className="flex flex-col items-start gap-3 sm:pt-12">
          <Pill>{speaker.role}</Pill>
          <h2
            id={titleId}
            className="font-space-grotesk text-experience-title font-medium text-ink-strong"
          >
            {speaker.name}
          </h2>
          <p className="font-body text-base leading-relaxed text-muted-on-light">
            {speaker.title}
            {speaker.org && <span className="text-ink-strong">, {speaker.org}</span>}
          </p>
          {(speaker.session || speaker.topic) && (
            <div className="mt-2 border-t border-hairline pt-4">
              {speaker.session && (
                <p className="font-space-grotesk text-sm font-medium uppercase tracking-widest text-ink-card">
                  {speaker.session}
                </p>
              )}
              {speaker.topic && (
                <p className="mt-2 font-playfair text-md-tight italic !leading-snug text-accent">
                  {speaker.topic}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}

/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import SpeakerDialog from "@/components/ui/SpeakerDialog";
import { speakerPhotoStyle } from "@/lib/speaker-framing";
import type { Speaker } from "@/lib/content";

/** A speaker's photo, name and title on a card. Clicking opens their session
 * details. Renders an <li>, so use it inside a <ul>. */
export default function SpeakerCard({ speaker }: { speaker: Speaker }) {
  const [open, setOpen] = useState(false);

  return (
    <li className="group relative w-[calc((100%_-_1rem)/2)] sm:w-[calc((100%_-_2rem)/3)] lg:w-[calc((100%_-_3rem)/4)]">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-label={`${speaker.name}: view session details`}
        className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-panel"
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-panel bg-gradient-to-b from-ink-card to-ink shadow-black/10 transition-[transform,box-shadow] duration-300 ease-out group-hover:-translate-y-1 group-hover:shadow-xl">
          <img
            src={speaker.src}
            alt=""
            loading="lazy"
            style={speakerPhotoStyle(speaker.src, speaker.image)}
          />
          <span className="absolute top-3 left-3 rounded-pill bg-white/90 px-3 py-1 font-space-grotesk text-xs font-medium text-ink-strong">
            {speaker.role}
          </span>
          <span
            aria-hidden
            className="absolute top-3 right-3 flex h-7 w-7 items-center justify-center rounded-pill bg-accent text-base leading-none font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100"
          >
            +
          </span>
        </div>
        <div className="px-1 pt-4">
          <h3 className="font-space-grotesk text-audience-title font-medium text-ink-strong">
            {speaker.name}
          </h3>
          <p className="mt-1.5 line-clamp-3 font-body text-partner-body text-muted-on-light">
            {speaker.title}
            {speaker.org && <span className="text-ink-strong">, {speaker.org}</span>}
          </p>
        </div>
      </button>
      {open && <SpeakerDialog speaker={speaker} onClose={() => setOpen(false)} />}
    </li>
  );
}

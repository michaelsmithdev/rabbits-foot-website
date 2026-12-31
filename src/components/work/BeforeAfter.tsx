"use client";

import Image from "next/image";
import { useState } from "react";

import type { WorkImage } from "@/data/workProjects";

export default function BeforeAfter({
  before,
  after,
  title,
}: {
  before: WorkImage;
  after: WorkImage;
  title: string;
}) {
  const [position, setPosition] = useState(50);

  return (
    <figure className="relative mt-8 aspect-[4/5] overflow-hidden rounded-[1.5rem] border border-black/10 bg-[#101210] shadow-[0_16px_45px_rgba(16,18,16,0.08)] sm:aspect-[4/3] lg:aspect-[16/10]">
      <Image
        src={after.src}
        alt={after.alt}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 80vw"
        style={{ objectPosition: after.position }}
        className="object-cover"
      />
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Image
          src={before.src}
          alt={before.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 80vw"
          style={{ objectPosition: before.position }}
          className="object-cover"
        />
      </div>
      <span className="absolute left-4 top-4 rounded-full bg-black/70 px-3 py-1 text-xs font-black uppercase tracking-widest text-white">
        Before
      </span>
      <span className="absolute right-4 top-4 rounded-full bg-[#84bd00] px-3 py-1 text-xs font-black uppercase tracking-widest text-black">
        After
      </span>
      <div
        aria-hidden="true"
        className="absolute inset-y-0 w-1 -translate-x-1/2 bg-[#84bd00]"
        style={{ left: `${position}%` }}
      />
      <input
        type="range"
        min={0}
        max={100}
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        aria-label={`Before and after comparison slider for ${title}`}
        className="absolute inset-x-0 bottom-4 mx-auto w-[calc(100%-2rem)] accent-[#84bd00]"
      />
      <figcaption className="sr-only">
        Drag the slider to compare before and after photos of {title}.
      </figcaption>
    </figure>
  );
}

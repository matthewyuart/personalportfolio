"use client";

import { useState } from "react";
import Image from "next/image";
import type { Fig } from "@/content/content";

// Before/after slider. The after image is the base; the before image sits
// on top, clipped to the left of the handle. The control is a real
// <input type="range"> stretched over the figure, so pointer, touch, and
// keyboard all work without custom event code.
export default function Compare({
  before,
  after,
  caption,
}: {
  before: Fig;
  after: Fig;
  caption?: string;
}) {
  const [v, setV] = useState(50);

  return (
    <figure className="ss-fig">
      <div className="cmp" style={{ aspectRatio: `${after.w} / ${after.h}` }}>
        <Image src={after.src} alt={after.alt} fill sizes="(max-width: 640px) 92vw, 660px" style={{ objectFit: "cover" }} />
        <div className="cmp-top" style={{ clipPath: `inset(0 ${100 - v}% 0 0)` }}>
          <Image src={before.src} alt={before.alt} fill sizes="(max-width: 640px) 92vw, 660px" style={{ objectFit: "cover" }} />
        </div>
        <div className="cmp-handle" style={{ left: `${v}%` }} aria-hidden>
          <span />
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={v}
          onChange={(e) => setV(+e.target.value)}
          aria-label="Reveal the earlier version"
        />
      </div>
      {caption && <figcaption className="ss-cap">{caption}</figcaption>}
    </figure>
  );
}

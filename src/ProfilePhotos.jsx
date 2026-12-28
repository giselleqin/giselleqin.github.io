import React, { useState } from "react";
import { BloomField } from "./BloomField";
import { prefersReducedMotion } from "./motion-preference";

const photos = [
  {
    id: "demonstration",
    width: 1320,
    height: 990,
    caption: "Presenting my design to Dior’s Chief Sustainability Officer for China and Head of Womenswear in France at Shanghai International Design Week.",
  },
  {
    id: "documenting",
    width: 990,
    height: 1320,
    caption: "Behind the scenes of the LaserMorph product shoot.",
  },
  {
    id: "exhibition",
    width: 1320,
    height: 742,
    caption: "A group photo at Shanghai International Design Week.",
  },
  {
    id: "design-festival",
    width: 990,
    height: 1320,
    caption: "At Shanghai International Design Week.",
  },
  {
    id: "wdcc",
    width: 1320,
    height: 878,
    caption: "Volunteering at the World Design Cities Conference (WDCC).",
  },
];

export function ProfilePortrait({ loading }) {
  return (
    <div className="profile-portrait">
      <img
        src="/assets/research-portrait.webp"
        srcSet="/assets/research-portrait-small.webp 860w, /assets/research-portrait.webp 1672w"
        sizes="(max-width: 680px) calc(100vw - 44px), 52vw"
        alt="Xuemeng Qin in front of the LaserMorph project board"
        width="1672"
        height="941"
        loading={loading}
      />
    </div>
  );
}

function tiltPrint(event) {
  if (event.pointerType !== "mouse" || prefersReducedMotion()) return;
  const print = event.currentTarget;
  const bounds = print.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - .5;
  const y = (event.clientY - bounds.top) / bounds.height - .5;
  print.style.setProperty("--tilt-x", `${-y * 12}deg`);
  print.style.setProperty("--tilt-y", `${x * 12}deg`);
}

export function ProfilePhotos() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="profile-photos" role="group" aria-label="Work photos"
      onKeyDown={(event) => {
        if (event.key === "Escape" && selected) setSelected(null);
      }}
    >
      <BloomField placement="photos" />
      {photos.map(({ id, width, height, caption }, index) => (
        <button
          key={id}
          className={`profile-print profile-print--${id}`}
          type="button"
          aria-label={caption}
          aria-pressed={selected === id}
          style={{ "--print-delay": `${index * 95}ms` }}
          onPointerMove={tiltPrint}
          onPointerLeave={(event) => {
            event.currentTarget.style.removeProperty("--tilt-x");
            event.currentTarget.style.removeProperty("--tilt-y");
          }}
          onClick={() => setSelected((current) => current === id ? null : id)}
        >
          <span className="profile-print-assembly">
            <span className="profile-print-paper">
              <img
                src={`/assets/profile/${id}.webp`}
                srcSet={`/assets/profile/${id}-small.webp ${width > height ? 320 : 240}w, /assets/profile/${id}.webp ${width}w`}
                sizes="(max-width: 680px) 40vw, 24vw"
                alt=""
                width={width}
                height={height}
                loading="lazy"
              />
            </span>
            <span className="profile-print-caption" aria-hidden="true">{caption}</span>
          </span>
        </button>
      ))}
    </div>
  );
}

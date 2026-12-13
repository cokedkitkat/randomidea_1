"use client";

import { toggleSound, useSoundOn } from "../lib/sound";

export default function SoundToggle() {
  const on = useSoundOn();
  return (
    <button
      type="button"
      onClick={toggleSound}
      aria-pressed={on}
      data-cursor=""
      className="flex items-center gap-2.5 whitespace-nowrap rounded-full border-2 border-white px-4 py-2 text-[15px] font-bold"
    >
      <span className="flex h-4 items-end gap-[3px]" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className="w-[3px] rounded-full bg-white"
            style={{
              height: on ? undefined : "3px",
              animation: on ? `bar 0.9s ease-in-out ${i * 0.15}s infinite alternate` : undefined,
              minHeight: 3,
            }}
          />
        ))}
      </span>
      Sound {on ? "on" : "off"}
    </button>
  );
}

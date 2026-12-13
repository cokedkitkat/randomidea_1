import { orbColors } from "../../lib/companions";

// Used when the device can't draw 3D, or asked for less motion. Same balls, no physics.
const spots = [
  { x: 62, y: 18, s: 15 }, { x: 78, y: 30, s: 11 }, { x: 54, y: 38, s: 9 }, { x: 86, y: 14, s: 8 },
  { x: 70, y: 48, s: 12 }, { x: 90, y: 44, s: 9 }, { x: 58, y: 8, s: 7 },
];

export default function StaticOrbs() {
  return (
    <div className="absolute inset-0" aria-hidden="true">
      <span className="ball absolute" style={{ left: "72%", top: "26%", width: "17vmin", height: "17vmin", ["--c" as string]: "#0a0a0d" }} />
      {spots.map((s, i) => (
        <span
          key={i}
          className="ball absolute"
          style={{ left: `${s.x}%`, top: `${s.y}%`, width: `${s.s}vmin`, height: `${s.s}vmin`, ["--c" as string]: orbColors[i % orbColors.length] }}
        />
      ))}
    </div>
  );
}

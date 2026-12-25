import { memo } from "react";
import { GrummelArm } from "./grummel/GrummelArt";

const LIGHT_COLORS = ["#ffd36b", "#ff6b6b", "#7fd1ff", "#b7f774", "#ffa7e1"];

/** Tiers as [apexY, baseY, baseHalfWidth] – must match the tier paths below. */
const TIERS = [
  [40, 138, 50],
  [88, 216, 76],
  [150, 300, 104],
] as const;

/** Widest half-width of the tree silhouette at height y. */
function treeHalfWidth(y: number) {
  return Math.max(0, ...TIERS.filter(([a, b]) => y >= a && y <= b).map(([a, b, w]) => ((y - a) / (b - a)) * w));
}

/** Points along a sagging, slightly tilted garland; bulbs are kept inside the silhouette. */
function garland(y: number, sag: number, count: number) {
  return Array.from({ length: count }, (_, i) => {
    const t = i / (count - 1);
    const py = y + Math.sin(t * Math.PI) * sag + (t - 0.5) * 16;
    const hw = treeHalfWidth(py) * 0.86;
    return { x: 140 - hw + t * hw * 2, y: py };
  });
}

const STRANDS = [garland(108, 8, 5), garland(170, 12, 7), garland(234, 14, 9), garland(280, 12, 11)];

const LIGHTS = STRANDS.flat().map((p, i) => ({ ...p, i, color: LIGHT_COLORS[i % LIGHT_COLORS.length] }));
const TWINKLE_GROUPS = [0, 1, 2].map((g) => LIGHTS.filter((l) => l.i % 3 === g));

const ORNAMENTS = [
  { x: 128, y: 112, r: 7, c: "#e0424f" },
  { x: 160, y: 128, r: 6, c: "#f2c14e" },
  { x: 104, y: 186, r: 8, c: "#f2c14e" },
  { x: 150, y: 176, r: 7, c: "#5bb4e5" },
  { x: 182, y: 196, r: 8, c: "#e0424f" },
  { x: 84, y: 252, r: 9, c: "#5bb4e5" },
  { x: 128, y: 246, r: 8, c: "#e0424f" },
  { x: 176, y: 258, r: 9, c: "#f2c14e" },
  { x: 208, y: 244, r: 7, c: "#e0424f" },
  { x: 112, y: 296, r: 8, c: "#f2c14e" },
  { x: 168, y: 302, r: 8, c: "#5bb4e5" },
];

/** Decorated Christmas tree with a glowing star, twinkling lights, ornaments and presents. */
/** The blue present (the one the Grummel steals). */
function BluePresent() {
  return (
    <>
      <rect x="166" y="352" width="60" height="40" rx="4" fill="#3d7fb8" />
      <rect x="190" y="352" width="11" height="40" fill="#f7f1e6" />
      <rect x="166" y="366" width="60" height="9" fill="#f7f1e6" />
      <path d="M195 352c-9-10-20-4-12 2zM195 352c9-10 20-4 12 2z" fill="#f7f1e6" />
    </>
  );
}

export const ChristmasTree = memo(function ChristmasTree({
  className,
  thiefKey,
}: {
  className?: string;
  /** Set (and changed) to play the Grummel stealing a present. */
  thiefKey?: number;
}) {
  return (
    <svg viewBox="0 0 280 400" className={className} overflow="visible" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="tree-tier" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2f7a55" />
          <stop offset="1" stopColor="#164330" />
        </linearGradient>
        <linearGradient id="tree-shade" x1="0" y1="0" x2="1" y2="0">
          <stop offset=".5" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".28" />
        </linearGradient>
        <radialGradient id="tree-star-glow">
          <stop offset="0" stopColor="#ffe28a" stopOpacity=".9" />
          <stop offset="1" stopColor="#ffe28a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="tree-ornament" cx=".35" cy=".3" r=".8">
          <stop offset="0" stopColor="#fff" stopOpacity=".75" />
          <stop offset=".35" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Ground shadow, trunk and tree skirt – the tree stands on the floor */}
      <ellipse cx="140" cy="392" rx="128" ry="8" fill="#000" opacity=".35" />
      <rect x="127" y="292" width="26" height="80" rx="3" fill="#5a3420" />
      <rect x="127" y="292" width="8" height="80" fill="#000" opacity=".18" />
      <ellipse cx="140" cy="378" rx="100" ry="14" fill="#a8273a" />
      <ellipse cx="140" cy="376" rx="100" ry="12" fill="#c62f3b" />
      <path d="M40 377 Q140 396 240 377" fill="none" stroke="#f4f7ff" strokeWidth="4" strokeLinecap="round" />

      {/* Tiers (bottom to top) */}
      {["M140 150L36 300q104 26 208 0z", "M140 88L64 216q76 20 152 0z", "M140 40L90 138q50 14 100 0z"].map((d) => (
        <g key={d}>
          <path d={d} fill="url(#tree-tier)" />
          <path d={d} fill="url(#tree-shade)" />
        </g>
      ))}

      {/* Light strands (wires) */}
      {STRANDS.map((strand, s) => (
        <polyline
          key={s}
          points={strand.map((p) => `${p.x},${p.y}`).join(" ")}
          fill="none"
          stroke="#1b2a22"
          strokeWidth="1.2"
          opacity=".7"
        />
      ))}

      {/* Bulbs in three groups that twinkle in turn – 3 animations instead of one per bulb */}
      {TWINKLE_GROUPS.map((group, g) => (
        <g key={g} className="animate-twinkle" style={{ animationDelay: `${g * -0.73}s` }}>
          {group.map((l) => (
            <g key={l.i}>
              <circle cx={l.x} cy={l.y} r="7" fill={l.color} opacity=".28" />
              <circle cx={l.x} cy={l.y} r="3.4" fill={l.color} />
            </g>
          ))}
        </g>
      ))}

      {/* Ornaments */}
      {ORNAMENTS.map((o, i) => (
        <g key={i}>
          <circle cx={o.x} cy={o.y} r={o.r} fill={o.c} />
          <circle cx={o.x} cy={o.y} r={o.r} fill="url(#tree-ornament)" />
          <rect x={o.x - 2} y={o.y - o.r - 3} width="4" height="4" rx="1" fill="#d9c08a" />
        </g>
      ))}

      {/* Star */}
      <circle cx="140" cy="34" r="30" fill="url(#tree-star-glow)" className="origin-center animate-glow-pulse" />
      <path
        d="M140 14l6.2 12.6 13.8 2-10 9.8 2.4 13.8L140 45.6l-12.4 6.6 2.4-13.8-10-9.8 13.8-2z"
        fill="#ffd86b"
        stroke="#fff2c2"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Presents in front of the tree, resting on skirt and floor (with contact shadows) */}
      <g>
        <ellipse cx="78" cy="393" rx="38" ry="5" fill="#000" opacity=".4" />
        <ellipse cx="196" cy="393" rx="34" ry="5" fill="#000" opacity=".4" />
        <ellipse cx="140" cy="394" rx="28" ry="4" fill="#000" opacity=".4" />

        <rect x="46" y="340" width="64" height="52" rx="4" fill="#c9343f" />
        <rect x="46" y="340" width="64" height="9" rx="3" fill="#000" opacity=".12" />
        <rect x="72" y="340" width="12" height="52" fill="#f2c14e" />
        <rect x="46" y="360" width="64" height="10" fill="#f2c14e" />
        <path d="M78 340c-12-14-26-6-16 3zM78 340c12-14 26-6 16 3z" fill="#f2c14e" />

        <g key={thiefKey ?? "blue"} className={thiefKey ? "gr-gone" : undefined}>
          <BluePresent />
        </g>

        <rect x="114" y="364" width="50" height="30" rx="4" fill="#2f7a55" />
        <rect x="114" y="364" width="50" height="6" rx="3" fill="#000" opacity=".12" />
        <rect x="134" y="364" width="10" height="30" fill="#e0424f" />
        <rect x="114" y="376" width="50" height="8" fill="#e0424f" />
        <path d="M139 364c-9-10-20-4-12 2zM139 364c9-10 20-4 12 2z" fill="#e0424f" />
        <circle cx="139" cy="364" r="2.6" fill="#b8323f" />
      </g>

      {thiefKey !== undefined && (
        <g key={thiefKey}>
          {/* "Just borrowing!" note left on the empty spot */}
          <g className="gr-note">
            <rect x="170" y="350" width="54" height="34" rx="2" fill="#fdf6e3" />
            <text x="197" y="364" textAnchor="middle" fontSize="8.5" fill="#5a3f80" fontWeight="700">
              Just
            </text>
            <text x="197" y="374" textAnchor="middle" fontSize="8.5" fill="#5a3f80" fontWeight="700">
              borrowing!
            </text>
            <text x="216" y="382" textAnchor="end" fontSize="6" fill="#7d5aa6">
              – G.
            </text>
          </g>
          {/* The arm reaches in from the right and carries the present away */}
          <g className="gr-arm">
            <g className="gr-carried">
              <BluePresent />
            </g>
            <g transform="translate(176 344) scale(.62)">
              <GrummelArm />
            </g>
          </g>
        </g>
      )}
    </svg>
  );
});

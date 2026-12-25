/*
 * "Grummel" – the app's own mischievous winter troll (original artwork, SVG groups without
 * an outer <svg> so they can be placed inside any scene).
 * Look: plum fur, long pointed ears, two little horns, big icy eyes, a striped knit beanie.
 */
const FUR = "#7d5aa6";
const FUR_DARK = "#5a3f80";
const FUR_LIGHT = "#a487cc";
const EYE = "#bff3ff";
const BEANIE = "#2f7f9e";
const BEANIE_STRIPE = "#f4efe4";

/** Head with beanie. Local box ≈ 0..120 × 0..130, eyes at y≈74. */
export function GrummelHead({ grin = true }: { grin?: boolean }) {
  return (
    <g>
      {/* Long pointed ears */}
      <path d="M26 74 L-6 50 L30 62 Z M94 74 L126 50 L90 62 Z" fill={FUR} />
      <path d="M22 70 L4 56 L28 64 Z M98 70 L116 56 L92 64 Z" fill="#d79bb8" opacity=".7" />
      {/* Wide round head */}
      <ellipse cx="60" cy="80" rx="38" ry="36" fill={FUR} />
      <path d="M26 92 Q60 130 94 92 Q88 118 60 118 Q32 118 26 92 Z" fill={FUR_DARK} opacity=".55" />
      <path
        d="M36 54 q4 -6 10 -8 M74 46 q6 2 10 8"
        stroke={FUR_LIGHT}
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Little horns peeking out under the beanie */}
      <path d="M34 50 l-8 -14 l14 8 Z M86 50 l8 -14 l-14 8 Z" fill="#e9dcc0" />
      {/* Big round icy eyes with a mischievous squint */}
      {[44, 76].map((x) => (
        <g key={x}>
          <circle cx={x} cy="74" r="10" fill={EYE} />
          <circle cx={x + (x < 60 ? 3 : -3)} cy="76" r="4.6" fill="#16202e" />
          <circle cx={x + (x < 60 ? 1.5 : -4.5)} cy="74" r="1.5" fill="#ffffff" />
          <path d={`M${x - 11} 70 Q${x} ${x < 60 ? 62 : 66} ${x + 11} 70 L${x + 11} 63 L${x - 11} 63 Z`} fill={FUR} />
        </g>
      ))}
      {/* Round button nose */}
      <circle cx="60" cy="88" r="5" fill="#4a2f6b" />
      <circle cx="58.5" cy="86.5" r="1.4" fill={FUR_LIGHT} />
      {/* Grin with two pointy teeth – or a pout */}
      {grin ? (
        <g>
          <path d="M40 96 Q60 114 80 96 Q72 108 60 108 Q48 108 40 96 Z" fill="#2a1830" />
          <path d="M48 99 l3 6 l3 -5 Z M66 100 l3 5 l3 -6 Z" fill="#ffffff" />
        </g>
      ) : (
        <path d="M46 104 Q60 96 74 104" stroke="#2a1830" strokeWidth="4" strokeLinecap="round" fill="none" />
      )}
      {/* Striped knit beanie with a pompom */}
      <path d="M24 52 Q26 14 60 12 Q94 14 96 52 Z" fill={BEANIE} />
      <path
        d="M27 38 Q60 30 93 38 L94 44 Q60 36 26 44 Z M32 24 Q60 16 88 24 L90 30 Q60 22 30 30 Z"
        fill={BEANIE_STRIPE}
      />
      <rect x="20" y="46" width="80" height="10" rx="5" fill={BEANIE_STRIPE} />
      <circle cx="60" cy="9" r="8" fill={BEANIE_STRIPE} />
    </g>
  );
}

/** Long furry arm reaching to the left; the hand's fingertips are at x≈0, y≈30. Length ≈ 260. */
export function GrummelArm() {
  return (
    <g>
      {/* Striped sleeve cuff at the far end */}
      <path
        d="M260 16 C200 14 150 16 110 18 C90 19 72 20 56 22 L58 40 C74 40 92 41 112 42 C152 44 200 46 260 46 Z"
        fill={FUR}
      />
      <path d="M260 38 C200 40 150 39 112 37" stroke={FUR_DARK} strokeWidth="3" fill="none" />
      <rect x="200" y="12" width="60" height="38" rx="6" fill={BEANIE} />
      <rect x="214" y="12" width="9" height="38" fill={BEANIE_STRIPE} />
      <rect x="234" y="12" width="9" height="38" fill={BEANIE_STRIPE} />
      {/* Round mitten-like hand with three stubby claws */}
      <circle cx="44" cy="31" r="15" fill={FUR} />
      {[
        [26, 20],
        [22, 32],
        [27, 44],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="6" fill={FUR} />
          <path d={`M${x - 5} ${y} l-6 -1 l5 4 Z`} fill="#e9dcc0" />
        </g>
      ))}
    </g>
  );
}

/** Whole little Grummel hanging from one raised hand (grip point at 40,0). Box ≈ 0..84 × 0..170. */
export function GrummelHanging() {
  return (
    <g>
      {/* Raised arm holding on */}
      <path d="M36 0 C34 14 34 30 38 46 L46 46 C46 30 46 14 44 0 Z" fill={FUR} />
      <circle cx="40" cy="2" r="6" fill={FUR} />
      {/* Round body with a striped sweater */}
      <ellipse cx="40" cy="104" rx="22" ry="30" fill={BEANIE} />
      <path
        d="M19 96 Q40 102 61 96 L62 104 Q40 110 18 104 Z M20 116 Q40 122 60 116 L58 124 Q40 130 22 124 Z"
        fill={BEANIE_STRIPE}
      />
      {/* Other arm flailing */}
      <path d="M58 86 C70 86 78 76 82 66" stroke={FUR} strokeWidth="8" strokeLinecap="round" fill="none" />
      {/* Short legs with big feet */}
      <path
        d="M32 130 C30 142 28 150 24 156M48 130 C50 142 54 150 58 156"
        stroke={FUR}
        strokeWidth="9"
        strokeLinecap="round"
        fill="none"
      />
      <ellipse cx="20" cy="160" rx="10" ry="5" fill={FUR_DARK} />
      <ellipse cx="62" cy="160" rx="10" ry="5" fill={FUR_DARK} />
      {/* Head on top of the body */}
      <g transform="translate(8 24) scale(.54)">
        <GrummelHead />
      </g>
    </g>
  );
}

import type { Piece } from "./catalog";
const views: Record<string, string[]> = {
  "tea-house": ["Red ribbed roof, white tea compartments and sachet pockets"],
  diffuser: ["House-shaped diffuser with wooden reeds and Italian lettering"],
  psalm: ["Round plaque with a lantern and Psalm 119:105 in Italian"],
  clock: ["Square white clock with a red border and a musician motif"],
  controller: ["Gaming controller resting on a Grand Theft Auto VI stand"],
  tray: [
    "Reference screenshot of a seated Jesus figure holding a tray overhead",
  ],
  cat: [
    "Single pearly cat beside the round diffuser",
    "Two kittens with a heart, side view",
    "Two kittens with a heart, angled view",
    "Two kittens with a heart, front view",
  ],
};
export function photoLabel(piece: Piece, index: number) {
  return views[piece.id]?.[index] ?? piece.name + " • view " + (index + 1);
}
function Pavilion() {
  return (
    <g>
      <path fill="#fff9ed" d="M75 110H225V244H75Z" />
      {[82, 218].map((x) => (
        <path key={x} strokeWidth="14" d={`M${x} 108V244`} />
      ))}
      <path
        fill="currentColor"
        d="M36 116Q110 103 150 45Q190 103 264 116Q150 134 36 116Z"
      />
      {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          stroke="#f7c3a9"
          strokeWidth="2"
          d={`M150 55Q${150 + 9 * i} 91 ${150 + 22 * i} 119`}
        />
      ))}
      <path d="M63 132H237M58 242H242V254H58Z" strokeWidth="8" />
      <circle cx="150" cy="43" r="9" fill="currentColor" />
      <circle cx="150" cy="178" r="30" />
      <path d="M120 178H180M150 148V208M129 157L171 199M129 199L171 157M110 240V221H190V240" />
    </g>
  );
}
const drawings: Record<string, string> = {
  clock:
    "M57 55H243V241H57Z M150 80V95M80 148H95M205 148H220M150 219V204M108 121L150 150L196 98",
  diffuser:
    "M63 155L150 85L237 155H218V241H82V155Z M130 241V186H170V241 M122 109L89 40M153 86L156 28M177 106L212 42",
  psalm:
    "M150 46A104 104 0 1 1 149 46Z M99 206H201L185 188H115Z M119 186L108 130H192L181 186M92 129L120 110H180L208 129Z M128 108V97A22 22 0 0 1 172 97V108 M150 177Q122 165 155 139Q176 172 150 177",
  controller:
    "M141 100Q65 67 52 126L31 198Q28 245 68 218L111 175H189L232 218Q272 245 269 198L248 126Q235 67 159 100Z M76 131H115M95 111V151M205 119H209M222 138H226M130 178V239H170V178M86 239H214",
  hoodie:
    "M98 100Q105 28 150 38Q195 28 202 100L239 130L251 202L211 208L210 247H90L89 208L49 202L61 130Z M98 100L150 122L202 100M137 119V158M163 119V158M109 219L126 180H174L191 219Z",
  tree: "M150 34L82 118H112L60 181H96L42 233H258L204 181H240L188 118H218Z M121 234V251H179V234 M150 97V233M110 168L150 201L190 168",
  coffee:
    "M45 145V227H255V145Z M74 145V67H166V145M94 97H146M196 145V87H232V145M54 190H246M112 149V221M189 149V221",
  cat: "M48 238Q40 204 68 164L61 95L95 117H126L157 95L151 164Q185 206 155 238Z M86 148H91M124 148H129M98 163L108 170L118 163M171 238H247V146L228 126V106H198V126L175 146Z M210 104L179 40M218 105L242 32M213 107V28",
  santa:
    "M73 135Q64 254 150 259Q236 254 227 135M65 132H235V107H65Z M80 105Q112 20 165 49L242 84L197 79L221 104 M241 83a13 13 0 1 0 1 0M115 153H120M180 153H185M89 183Q120 195 150 168Q180 195 211 183Q184 216 150 198Q116 216 89 183",
  sack: "M112 108L86 52L134 64L165 39L214 53L188 108C278 195 260 248 201 248H99C40 248 22 195 112 108Z M102 104H198M105 118H195M150 144L162 169L190 172L169 193L174 221L150 207L126 221L131 193L110 172L138 169Z",
  tray: "M106 115Q93 41 150 41Q207 41 194 115L238 178H187L202 251H98L113 178H62Z M116 91Q144 92 155 62Q160 92 184 91Q180 138 150 138Q120 138 116 91M43 165H257L232 190H68Z M140 195L132 246M158 195L168 246",
};
export default function Study({
  piece,
  index = 0,
}: {
  piece: Piece;
  index?: number;
}) {
  if (piece.id === "tray" && piece.images[index])
    return (
      <div className="tray-frame">
        <img
          src={piece.images[index]}
          alt={photoLabel(piece, index)}
          loading="lazy"
        />
      </div>
    );
  if (piece.images[index])
    return (
      <img
        src={piece.images[index]}
        alt={photoLabel(piece, index)}
        loading="lazy"
      />
    );
  return (
    <svg
      viewBox="0 0 300 300"
      role="img"
      aria-label={piece.name + " design study"}
      stroke="currentColor"
      fill="none"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {piece.id === "tea-house" ? (
        <Pavilion />
      ) : (
        <path d={drawings[piece.id]} />
      )}
    </svg>
  );
}

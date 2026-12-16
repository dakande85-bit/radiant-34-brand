export const collections = [
  "Home & Living",
  "Faith",
  "Gaming",
  "Seasonal",
  "Personalised",
];
const [home, faith, gaming, seasonal, custom] = collections;
import photos from "./photos.json";
export const pieces = [
  [
    "tea-house",
    "Tea House",
    home,
    "A red, ridged roof shelters stacks of tea sachets. Slip a packet into each front pocket to show which blend is inside.",
  ],
  [
    "clock",
    "Square Clock",
    custom,
    "Turn a family name or a short dedication into the centrepiece of a square clock.",
  ],
  [
    "diffuser",
    "Family House",
    home,
    "A house-shaped reed diffuser with heart details and an Italian message celebrating family.",
  ],
  [
    "psalm",
    "Lamp to My Feet",
    faith,
    "A round plaque pairing an illustration of a lantern with Psalm 119:105 in Italian.",
  ],
  [
    "controller",
    "Controller Stand",
    gaming,
    "A resting place for your controller between games.",
  ],
  [
    "hoodie",
    "Hoodie Can Holder",
    custom,
    "A miniature hoodie wraps around a favourite drink. Choose a colour and add initials.",
  ],
  [
    "tree",
    "Evergreen",
    seasonal,
    "Three fluted tiers form a green Christmas tree, with a slot down the centre to hold napkins upright.",
  ],
  [
    "coffee",
    "Coffee Station",
    home,
    "Keep cups, wooden stirrers and sugar sachets within reach in a black organiser with a tall compartment for coffee packets.",
  ],
  [
    "cat",
    "Cat & Reeds",
    home,
    "A round diffuser with an Italian inscription sits on a marbled tray. Explore two designs, a single pearly cat or two kittens holding a heart.",
  ],
  [
    "santa",
    "Santa’s Treats",
    seasonal,
    "A Father Christmas holder for small festive treats.",
  ],
  [
    "sack",
    "Gift Sack",
    seasonal,
    "A bright red sack with a sculpted rope tie and a rippled rim, ready for tiny gifts or wrapped sweets.",
  ],
  [
    "tray",
    "The Offering",
    faith,
    "A figure of Jesus holding a tray for keepsakes.",
  ],
]
  .map(([id, name, category, description]) => ({
    id,
    name,
    category,
    description,
    reference: ["clock", "controller", "tray"].includes(id),
    images: (photos as string[])
      .filter((path) =>
        path
          .split("/")
          .pop()
          ?.startsWith(id + "-"),
      )
      .sort()
      .map((path) => "/products/" + path),
  }))
  .sort((a, b) => Number(!!b.images.length) - Number(!!a.images.length));
export type Piece = (typeof pieces)[number];

const views: Record<string, string[]> = {
  "tea-house": ["Red ribbed roof, white tea compartments and sachet pockets"],
  coffee: [
    "Black coffee station with stacked cups, wooden stirrers and sachets",
  ],
  tree: ["Green tiered Christmas tree holding white napkins at a dining table"],
  sack: ["Red gift sack with a rope bow, miniature bears and candy canes"],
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

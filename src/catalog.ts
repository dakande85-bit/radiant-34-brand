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
    "A Christmas tree silhouette that holds folded napkins upright at the table.",
  ],
  [
    "coffee",
    "Coffee Station",
    home,
    "A black organiser to bring the little essentials of your morning coffee together.",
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
    "A miniature Santa sack for a small surprise on Christmas morning.",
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

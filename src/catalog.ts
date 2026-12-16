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
    "A little pavilion for the tea counter. Lift the roof to fill it, then draw a sachet from the opening below.",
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
    "A house-shaped reed diffuser with room for a family name.",
  ],
  [
    "psalm",
    "Lamp to My Feet",
    faith,
    "A round plaque inspired by Psalm 119:105, for a reading corner or bedside table.",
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
    "A small cat sits beside a reed diffuser, designed as a pair for a shelf or windowsill.",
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
].map(([id, name, category, description]) => ({
  id,
  name,
  category,
  description,
  images: (photos as string[])
    .filter((path) =>
      path
        .split("/")
        .pop()
        ?.startsWith(id + "-"),
    )
    .sort()
    .map((path) => "/products/" + path),
}));
export type Piece = (typeof pieces)[number];

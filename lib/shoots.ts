import type { Shot } from "@/lib/films";
import { catalogues, type CatalogueRow } from "@/lib/shoots-data";

export type BrandSlug = keyof typeof catalogues;

export interface ShootBrand {
  slug: BrandSlug;
  name: string;
  kind: "Model Shoot" | "Product Shoot";
  site: string;
  intro: string;
  /** Card picture, and the part of it to keep in view. */
  card: string;
}

export const shootBrands: ShootBrand[] = [
  {
    slug: "trasa",
    name: "Trasa",
    kind: "Model Shoot",
    site: "trasa.in",
    intro: "Leggings, activewear, tops and everyday wear, shown the way they are worn.",
    card: "/photos/b/trasa-tee.webp",
  },
  {
    slug: "cason",
    name: "Cason",
    kind: "Product Shoot",
    site: "cason.in",
    intro: "Cameras, audio, car gear and smart gadgets, each with a clean and clear picture.",
    card: "/photos/b/cason-speaker.webp",
  },
  {
    slug: "docoss",
    name: "Docoss",
    kind: "Product Shoot",
    site: "docoss.in",
    intro: "Aroma diffusers, appliances, locks, torches and home essentials.",
    card: "/photos/b/docoss-rain.webp",
  },
];

export const productCount = (slug: BrandSlug) => catalogues[slug].length;

/** A few products of every category, in turn (innerwear stays on the brand page). */
export function sampler(slug: BrandSlug, count: number): CatalogueRow[] {
  const groups = Object.values(Object.groupBy(catalogues[slug].filter((row) => !row[2].includes("Innerwear")), (row) => row[2])) as CatalogueRow[][];
  // Spread inside a category too, so neighbours are not the same item in another colour.
  const pick = (rows: CatalogueRow[], turn: number) => rows[(turn * 7 + 3) % rows.length];
  const out: CatalogueRow[] = [];
  for (let turn = 0; out.length < count; turn++) {
    for (const rows of groups) {
      const row = pick(rows, turn);
      if (out.length < count && !out.includes(row)) out.push(row);
    }
  }
  return out;
}

type Line = [picture: string, chapter: string, title: string, text: string];

const scripts: Record<BrandSlug, { lines: Line[]; making: Line }> = {
  trasa: {
    lines: [
      ["trasa-1", "The look", "A model shoot for Trasa", "Leggings, activewear and tops, shown the way they are worn."],
      ["trasa-2", "Movement", "We let the fabric move", "One turn shows the fall of a salwar better than any flat photo."],
      ["trasa-3", "Colour", "We keep the colour true", "The light is set for the shade, so it looks right on every screen."],
      ["trasa-4", "Real life", "We take it out of the studio", "A home scene helps shoppers picture their own day."],
      ["trasa-5", "Fit", "We show the fit up close", "Neckline, sleeve and texture, clear at a glance."],
    ],
    making: ["trasa-polo", "Retouch", "Then we finish every frame", "From a dark set to a clean, store-ready picture."],
  },
  cason: {
    lines: [
      ["cason-radio", "The mood", "A product shoot for Cason", "Every gadget gets a colour and a mood of its own."],
      ["cason-binoculars", "Angle", "We find its best angle", "The side that shows the most is the side shoppers see first."],
      ["cason-earbuds", "Texture", "We light the surface", "Soft light for matte, sharp light for metal and glass."],
      ["cason-charger", "In use", "We show how it is used", "One look and the shopper knows what it does."],
    ],
    making: ["cason-monocular", "Retouch", "Then we finish every frame", "From a dark set to a clean, store-ready picture."],
  },
  docoss: {
    lines: [
      ["docoss-ship", "The mood", "A product shoot for Docoss", "Warm light and a real room turn a gadget into a gift."],
      ["docoss-gramophone", "The scene", "We build a small scene", "Wood, lamps and a little mist: the feeling comes first."],
      ["docoss-fire", "Glow", "We make the glow visible", "The room light stays low, so the product does the shining."],
      ["docoss-adapter", "Detail", "We show every detail", "Ports, pins and buttons, sharp enough to read."],
      ["docoss-kettle", "Everyday", "We add a touch of life", "One cup of coffee tells you what the kettle is for."],
    ],
    making: ["docoss-fan", "Retouch", "Then we finish every frame", "From a dark set to a clean, store-ready picture."],
  },
};

const walls: Record<BrandSlug, string[]> = {
  trasa: ["trasa-wall-1", "trasa-wall-2", "trasa-wall-3"],
  cason: ["cason-wall-action", "cason-wall-inflator", "cason-wall-mic"],
  docoss: ["docoss-wall-slush", "docoss-wall-lock", "docoss-wall-camp"],
};

const photo = (name: string) => `/photos/b/${name}.webp`;

/** The story of one brand's shoot. */
export function shootFilm(brand: ShootBrand): Shot[] {
  const { lines, making } = scripts[brand.slug];
  return [
    ...lines.map(([picture, chapter, title, text]) => ({
      chapter,
      title,
      text,
      seconds: 5,
      ...(brand.kind === "Model Shoot"
        ? { clip: `/films/shoots/${picture}.mp4`, focus: "62% 50%" }
        : { photo: photo(picture), studio: true }),
    })),
    {
      chapter: making[1],
      title: making[2],
      text: making[3],
      seconds: 7,
      making: { craft: "photo" as const, name: brand.name, photos: [photo(making[0])], studio: true },
    },
    {
      chapter: "The range",
      title: `${productCount(brand.slug)} products, one look`,
      text: "Scroll down to see every product.",
      seconds: 6,
      wall: walls[brand.slug].map(photo),
    },
  ];
}

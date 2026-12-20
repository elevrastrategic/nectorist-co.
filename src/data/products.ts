import type { JarSize, Product } from "@/types/product";

export const JAR_SIZES: JarSize[] = ["250 g", "500 g", "1 kg"];

export const products: Product[] = [
  {
    slug: "ber-honey",
    name: "Ber honey",
    tagline: "Rich and fruity",
    description:
      "Made by bees feeding on the blossoms of the ber (Indian jujube) tree. A deep amber honey with a full, warm taste.",
    story:
      "Ber trees flower across dry, sunny land, and their blossoms give this honey its deep colour and rounded, fruity character. It's the one to reach for when you want honey to really taste of something.",
    tastingNotes: ["Deep amber", "Fruity", "Caramel-like"],
    bestWith: ["Chai", "Warm milk", "Porridge"],
    image: { src: "/images/ber.jpg", alt: "Nectorist & co. Ber Honey jar with jujube fruit and a honey dipper" },
    tint: "ber",
    sizes: JAR_SIZES,
    defaultSize: "500 g",
  },
  {
    slug: "mustard-honey",
    name: "Mustard honey",
    labelName: "Mustard Raw Honey",
    tagline: "Mild and creamy",
    description:
      "From bright yellow mustard fields in bloom. Light and gentle, and it naturally sets into a smooth, creamy texture.",
    story:
      "Mustard honey crystallises quickly into a soft, spreadable cream. That's a sign it's raw. Spread it like butter, or warm the jar gently if you prefer it runny.",
    tastingNotes: ["Light golden", "Mild", "Sets creamy"],
    bestWith: ["Toast", "Parathas", "Yoghurt"],
    image: { src: "/images/mustard.jpg", alt: "Nectorist & co. Mustard Raw Honey jar with mustard flowers" },
    tint: "mustard",
    sizes: JAR_SIZES,
    defaultSize: "500 g",
  },
  {
    slug: "mixed-honey",
    name: "Mixed honey",
    labelName: "Rajasthan Multiflora Honey",
    tagline: "Wild flowers",
    description:
      "Gathered from the many wild flowers of Rajasthan. Bold and layered, and every batch is a little different.",
    story:
      "Our Rajasthan Multiflora honey comes from bees roaming the region's wild flora, so each harvest carries the flowers of its season. Bold, floral and never quite the same twice.",
    tastingNotes: ["Dark amber", "Bold", "Floral"],
    bestWith: ["Salad dressings", "Marinades", "Lemon water"],
    image: { src: "/images/mixed.jpg", alt: "Nectorist & co. Rajasthan Multiflora Honey jar with honeycomb and wildflowers" },
    tint: "mixed",
    sizes: JAR_SIZES,
    defaultSize: "500 g",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

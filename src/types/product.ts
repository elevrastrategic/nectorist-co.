export type JarSize = "250 g" | "500 g" | "1 kg";

export interface Product {
  /** URL-safe identifier, used for /honey/[slug]. */
  slug: string;
  name: string;
  /** Name printed on the jar label, when it differs from the display name. */
  labelName?: string;
  tagline: string;
  description: string;
  story: string;
  tastingNotes: string[];
  bestWith: string[];
  image: { src: string; alt: string };
  /** Theme token used as the card's background tint. */
  tint: "ber" | "mustard" | "mixed";
  sizes: JarSize[];
  defaultSize: JarSize;
}

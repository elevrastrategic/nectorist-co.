import type { MetadataRoute } from "next";

export const dynamic = "force-static";
import { siteConfig } from "@/config/site";
import { products } from "@/data/products";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteConfig.url}/`, priority: 1 },
    ...products.map((p) => ({ url: `${siteConfig.url}/honey/${p.slug}/`, priority: 0.8 })),
  ];
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/config/site";
import { getProduct, products } from "@/data/products";
import { ProductDetail } from "@/features/products/ProductDetail";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description,
    openGraph: { images: [`${siteConfig.url}${product.image.src}`] },
  };
}

export default async function HoneyPage({ params }: { params: Promise<Params> }) {
  const product = getProduct((await params).slug);
  if (!product) notFound();

  return (
    <Section style={{ paddingTop: "clamp(40px, 5vw, 72px)" }}>
      <ProductDetail product={product} />
    </Section>
  );
}

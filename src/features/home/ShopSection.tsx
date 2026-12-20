import { Section, SectionHead } from "@/components/ui/Section";
import { ProductGrid } from "@/features/products/ProductGrid";

export function ShopSection() {
  return (
    <Section id="shop">
      <SectionHead title="Pick your honey" intro="Every flavour comes in 250 g, 500 g and 1 kg jars." />
      <ProductGrid />
    </Section>
  );
}

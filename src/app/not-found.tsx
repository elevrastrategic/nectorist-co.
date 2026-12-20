import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";

export default function NotFound() {
  return (
    <Section>
      <h1>We couldn&apos;t find that page</h1>
      <p className="lede">It may have moved. Our honeys are just a click away.</p>
      <ButtonLink href="/#shop" withArrow>See all honeys</ButtonLink>
    </Section>
  );
}

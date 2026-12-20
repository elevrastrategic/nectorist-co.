import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import s from "./home.module.css";

export function ComingSoon() {
  return (
    <Section>
      <div className={s.soonBox}>
        <div>
          <h2>Honey is just the beginning</h2>
          <p className="lede" style={{ color: "inherit" }}>
            Nectorist &amp; co. is a food brand, and more honest pantry products are on the way. Each will follow the same
            rule as our honey: real ingredients, nothing unnecessary.
          </p>
          <ButtonLink href="#order">Get notified</ButtonLink>
        </div>
        <div className={s.shelf} aria-label="Product shelf">
          <div className={s.now}>Ber, Mustard and Mixed honey<br />Available now</div>
          <div className={s.next}>Next product<br />Coming soon</div>
          <div className={s.later}>More to come</div>
        </div>
      </div>
    </Section>
  );
}

import { Section } from "@/components/ui/Section";
import { careTips } from "@/data/content";
import s from "./home.module.css";

const tipColours = ["var(--primary)", "var(--accent-2)", "var(--accent)"];

export function CareTips() {
  return (
    <Section className={s.care} innerClassName={s.split}>
      <div>
        <h2>Turned thick and cloudy? <em>That&apos;s a good sign.</em></h2>
        <p className="lede">
          Raw honey naturally crystallises over time, especially when it&apos;s cool. It hasn&apos;t gone off. It&apos;s what
          real, unheated honey does. Mustard honey does it fastest, setting into a smooth cream.
        </p>
      </div>
      <ul className={s.tips}>
        {careTips.map((t, i) => (
          <li key={t.title} style={{ background: tipColours[i] }}>
            <b>{t.title}</b>{t.body}
          </li>
        ))}
      </ul>
    </Section>
  );
}

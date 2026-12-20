import { Section } from "@/components/ui/Section";
import { journeySteps } from "@/data/content";
import s from "./home.module.css";

export function Journey() {
  return (
    <Section id="journey" className={s.journey}>
      <h2>From the hive to your table</h2>
      <p className="lede">Four simple steps, with nothing in between that changes the honey.</p>
      <ol className={s.steps}>
        {journeySteps.map((step, i) => (
          <li key={step.title}>
            <span className={s.stepNum}>{i + 1}</span>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

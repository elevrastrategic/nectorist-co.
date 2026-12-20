import { Section } from "@/components/ui/Section";
import { faqs } from "@/data/content";
import s from "./home.module.css";

export function Faq() {
  return (
    <Section id="faq" innerClassName={s.faqGrid}>
      <div>
        <h2>Questions, answered</h2>
        <p className="lede">Anything else? Send us a message with your order enquiry.</p>
      </div>
      <div>
        {faqs.map((f, i) => (
          <details key={f.q} open={i === 0}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

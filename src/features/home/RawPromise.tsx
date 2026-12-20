import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { rawPoints } from "@/data/content";
import { cn } from "@/lib/cn";
import s from "./home.module.css";

const badgeColours = ["var(--primary)", "var(--accent)", "var(--accent-2)", "#bfe6c4"];

export function RawPromise() {
  return (
    <Section id="raw" className={s.raw} innerClassName={s.split}>
      <div className={cn(s.pic, s.rawPic)}>
        <Image src="/images/jar-photo.jpg" alt="Nectorist & co. Rajasthan Multiflora Honey jar with honey splashing around it" fill sizes="(max-width: 860px) 92vw, 520px" />
      </div>
      <div>
        <h2>What &quot;raw&quot; means in every jar</h2>
        <p className="lede">
          Most supermarket honey is heated and finely filtered so it stays runny on the shelf. Ours is left as close to
          the comb as possible.
        </p>
        <div className={s.points}>
          {rawPoints.map((p, i) => (
            <div key={p.title} className={s.point}>
              <span className={s.num} style={{ background: badgeColours[i] }}>{i + 1}</span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

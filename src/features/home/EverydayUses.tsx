import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { everydayUses } from "@/data/content";
import { cn } from "@/lib/cn";
import s from "./home.module.css";

export function EverydayUses() {
  return (
    <Section innerClassName={s.split}>
      <div>
        <h2>Made for every day</h2>
        <p className="lede">A spoon of real honey makes ordinary moments better. A few of our favourite ways to use each flavour:</p>
        <ul className={s.useList}>
          {everydayUses.map((u) => (
            <li key={u.title}><b>{u.title}</b><span>{u.body}</span></li>
          ))}
        </ul>
      </div>
      <div className={cn(s.pic, s.usePic)}>
        <Image src="/images/lifestyle.jpg" alt="Honey drizzled over yoghurt with fruit, beside a cup of chai and toast" fill sizes="(max-width: 860px) 92vw, 600px" />
      </div>
    </Section>
  );
}

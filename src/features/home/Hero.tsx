import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import s from "./home.module.css";

export function Hero() {
  return (
    <Section className={s.hero} innerClassName={s.heroGrid}>
      <div>
        <h1>Honey that tastes like where it&apos;s from.</h1>
        <p className="lede">
          Raw, naturally flavoured honey in three flavours: Ber, Mustard and Mixed. Straight from hive to jar, with
          nothing taken out and nothing added.
        </p>
        <div className={s.cta}>
          <ButtonLink href="#shop" withArrow>Shop the honeys</ButtonLink>
          <ButtonLink href="#journey" variant="ghost">How it&apos;s made</ButtonLink>
        </div>
        <ul className={s.chips}>
          <li>100% natural and raw</li>
          <li>No added sugar</li>
          <li>No preservatives</li>
        </ul>
      </div>
      <div className={s.art}>
        <div className={s.arch}>
          <Image
            src="/images/hero.jpg"
            alt="A jar of Nectorist & co. Rajasthan Multiflora Honey on a rock among wildflowers"
            fill
            priority
            sizes="(max-width: 860px) 92vw, 560px"
          />
        </div>
        <div className={`${s.sticker} ${s.s1}`}>100%<br />raw</div>
        <div className={`${s.sticker} ${s.s2}`}>3<br />flavours</div>
      </div>
    </Section>
  );
}

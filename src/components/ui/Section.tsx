import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";
import s from "./ui.module.css";

type SectionProps = ComponentPropsWithoutRef<"section"> & { innerClassName?: string };

/** Full-width band with consistent padding and a centred, max-width container. */
export function Section({ className, innerClassName, children, ...rest }: SectionProps) {
  return (
    <section className={cn(s.section, className)} {...rest}>
      <div className={cn(s.container, innerClassName)}>{children}</div>
    </section>
  );
}

export function SectionHead({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className={s.eyebrowHead}>
      <h2>{title}</h2>
      {intro && <p className="lede">{intro}</p>}
    </div>
  );
}

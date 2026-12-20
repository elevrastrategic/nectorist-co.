import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";
import s from "./ui.module.css";

interface StyleProps {
  variant?: "solid" | "ghost";
  size?: "md" | "sm";
  fullWidth?: boolean;
  withArrow?: boolean;
}

function classes({ variant = "solid", size = "md", fullWidth }: StyleProps, extra?: string) {
  return cn(s.btn, variant === "ghost" && s.ghost, size === "sm" && s.small, fullWidth && s.full, extra);
}

function Content({ children, withArrow }: { children: ReactNode; withArrow?: boolean }) {
  return (
    <>
      {children}
      {withArrow && <span className={s.arrow} aria-hidden="true">→</span>}
    </>
  );
}

type ButtonProps = StyleProps & ComponentPropsWithoutRef<"button">;

export function Button({ variant, size, fullWidth, withArrow, className, children, ...rest }: ButtonProps) {
  return (
    <button className={classes({ variant, size, fullWidth }, className)} {...rest}>
      <Content withArrow={withArrow}>{children}</Content>
    </button>
  );
}

type ButtonLinkProps = StyleProps & ComponentPropsWithoutRef<typeof Link>;

export function ButtonLink({ variant, size, fullWidth, withArrow, className, children, ...rest }: ButtonLinkProps) {
  return (
    <Link className={classes({ variant, size, fullWidth }, className)} {...rest}>
      <Content withArrow={withArrow}>{children}</Content>
    </Link>
  );
}

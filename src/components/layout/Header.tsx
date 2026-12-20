"use client";

import Link from "next/link";
import { useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";
import { Logo } from "./Logo";
import { ThemeSwitcher } from "./ThemeSwitcher";
import s from "./layout.module.css";

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className={s.header}>
      <div className={s.bar}>
        <Logo />
        <button
          type="button"
          className={s.menuBtn}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <span /><span /><span />
        </button>
        <nav id="site-nav" className={cn(s.nav, open && s.navOpen)} aria-label="Main">
          {siteConfig.nav.map((item) => (
            <Link key={item.href} href={item.href} onClick={close}>
              {item.label}
            </Link>
          ))}
          <ThemeSwitcher />
          <ButtonLink href="/#order" size="sm" onClick={close}>
            Order now
          </ButtonLink>
        </nav>
      </div>
    </header>
  );
}

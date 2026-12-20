import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import s from "./layout.module.css";

/** The brand logo, with a light version shown on dark themes. */
export function Logo() {
  return (
    <Link href="/" className={s.logo} aria-label={`${siteConfig.name} home`}>
      <Image className={s.logoLight} src="/images/logo.png" alt={siteConfig.name} width={900} height={176} priority />
      <Image className={s.logoDark} src="/images/logo-light.png" alt="" width={900} height={176} priority />
    </Link>
  );
}

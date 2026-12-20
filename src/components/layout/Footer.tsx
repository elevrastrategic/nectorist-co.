import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { products } from "@/data/products";
import s from "./layout.module.css";

export function Footer() {
  return (
    <footer className={s.footer}>
      <div className={s.footGrid}>
        <div>
          <Image src="/images/logo-light.png" alt={siteConfig.name} width={900} height={176} />
          <p>Raw, naturally flavoured honey in Ber, Mustard and Mixed. More honest food on the way.</p>
        </div>
        <div>
          <h3>Our honey</h3>
          <ul>
            {products.map((p) => (
              <li key={p.slug}><Link href={`/honey/${p.slug}`}>{p.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Explore</h3>
          <ul>
            {siteConfig.nav.map((item) => (
              <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
            ))}
            <li><Link href="/#order">Order enquiry</Link></li>
          </ul>
        </div>
        <div className={s.wordmark} aria-hidden="true">NECTORIST &amp; co.</div>
        <div className={s.base}>
          <span>© {new Date().getFullYear()} {siteConfig.name}</span>
          <span>Made with care, by bees and people.</span>
        </div>
      </div>
    </footer>
  );
}

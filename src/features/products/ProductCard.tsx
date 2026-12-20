"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import type { Product } from "@/types/product";
import { SizePicker } from "./SizePicker";
import { useProductOrder } from "./useProductOrder";
import s from "./products.module.css";

export function ProductCard({ product }: { product: Product }) {
  const { size, setSize, orderNow } = useProductOrder(product);
  const href = `/honey/${product.slug}`;

  return (
    <article className={s.card} style={{ "--tint": `var(--tint-${product.tint})` } as React.CSSProperties}>
      <Link href={href} className={s.photo} tabIndex={-1} aria-hidden="true">
        <Image src={product.image.src} alt="" fill sizes="(max-width: 900px) 92vw, 380px" />
        <span className={s.tag}>{product.tagline}</span>
      </Link>
      <div className={s.body}>
        <h3><Link href={href}>{product.name}</Link></h3>
        {product.labelName && <p className={s.label}>On the label: {product.labelName}</p>}
        <p className={s.desc}>{product.description}</p>
        <ul className={s.notes}>
          {product.tastingNotes.map((n) => <Chip key={n}>{n}</Chip>)}
        </ul>
        <SizePicker
          name={`size-${product.slug}`}
          label={`Jar size for ${product.name}`}
          sizes={product.sizes}
          value={size}
          onChange={setSize}
        />
        <Button fullWidth withArrow onClick={orderNow}>
          Order {product.name.toLowerCase()}
        </Button>
      </div>
    </article>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import type { Product } from "@/types/product";
import { SizePicker } from "./SizePicker";
import { useProductOrder } from "./useProductOrder";
import s from "./products.module.css";

export function ProductDetail({ product }: { product: Product }) {
  const { size, setSize, orderNow } = useProductOrder(product);

  return (
    <div className={s.detail} style={{ "--tint": `var(--tint-${product.tint})` } as React.CSSProperties}>
      <div className={s.detailPhoto}>
        <Image src={product.image.src} alt={product.image.alt} fill priority sizes="(max-width: 860px) 92vw, 600px" />
      </div>
      <div className={s.detailBody}>
        <Link href="/#shop" className={s.back}>← All honeys</Link>
        <h1>{product.name}</h1>
        {product.labelName && <p className={s.label}>On the label: {product.labelName}</p>}
        <p className="lede">{product.description}</p>
        <p>{product.story}</p>
        <ul className={s.notes}>
          {product.tastingNotes.map((n) => <Chip key={n}>{n}</Chip>)}
        </ul>
        <div className={s.bestWith}>
          <h2>Best with</h2>
          <ul>{product.bestWith.map((b) => <Chip key={b}>{b}</Chip>)}</ul>
        </div>
        <SizePicker name="size" label={`Jar size for ${product.name}`} sizes={product.sizes} value={size} onChange={setSize} />
        <Button fullWidth withArrow onClick={orderNow}>
          Order {size} of {product.name.toLowerCase()}
        </Button>
      </div>
    </div>
  );
}

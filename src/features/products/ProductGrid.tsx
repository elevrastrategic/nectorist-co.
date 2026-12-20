import { products } from "@/data/products";
import { ProductCard } from "./ProductCard";
import s from "./products.module.css";

export function ProductGrid() {
  return (
    <div className={s.grid}>
      {products.map((p) => <ProductCard key={p.slug} product={p} />)}
    </div>
  );
}

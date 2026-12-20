import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { products } from "@/data/products";
import { OrderForm } from "@/features/order/OrderForm";
import s from "./home.module.css";

export function OrderSection() {
  return (
    <Section id="order" className={s.order} innerClassName={s.orderGrid}>
      <div>
        <h2>Order your jar</h2>
        <p className="lede">Tell us which honey and size you&apos;d like, and we&apos;ll get back to you to confirm your order and delivery.</p>
        <div className={s.minis}>
          {products.map((p) => (
            <div key={p.slug} className={s.mini}>
              <Image src={p.image.src} alt={p.name} fill sizes="140px" />
            </div>
          ))}
        </div>
      </div>
      <OrderForm />
    </Section>
  );
}

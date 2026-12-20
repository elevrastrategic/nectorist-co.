"use client";

import { useActionState, useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { JAR_SIZES, products } from "@/data/products";
import type { JarSize } from "@/types/product";
import { cn } from "@/lib/cn";
import { submitOrder, type OrderFormState } from "./submit-order";
import { useOrder } from "./OrderContext";
import { NOTIFY_ONLY } from "./validation";
import s from "./order.module.css";

const initialState: OrderFormState = { status: "idle" };

function statusMessage(state: OrderFormState): string | null {
  switch (state.status) {
    case "received":
      return `Thank you, ${state.name}. We've got your enquiry and will be in touch soon.`;
    case "not-configured":
      return `Thanks, ${state.name}. Online ordering opens very soon, so please check back shortly.`;
    case "error":
      return "Something went wrong. Please try again in a moment.";
    default:
      return null;
  }
}

export function OrderForm() {
  const [state, formAction, pending] = useActionState(submitOrder, initialState);
  const { selection } = useOrder();
  const [product, setProduct] = useState(products[2].slug);
  const [size, setSize] = useState<JarSize>("500 g");

  // When a visitor clicks "Order" on a product, pre-fill the form.
  useEffect(() => {
    if (!selection) return;
    setProduct(selection.productSlug);
    setSize(selection.size);
  }, [selection]);

  const errors = state.status === "invalid" ? state.errors : {};
  const message = statusMessage(state);

  return (
    <form action={formAction} className={s.form} noValidate>
      <Field label="Your name" error={errors.name}>
        <input name="name" autoComplete="name" required aria-invalid={!!errors.name} />
      </Field>
      <Field label="Phone or email" error={errors.contact}>
        <input name="contact" autoComplete="email" required aria-invalid={!!errors.contact} />
      </Field>
      <Field label="Honey" error={errors.productSlug}>
        <select name="product" value={product} onChange={(e) => setProduct(e.target.value)}>
          {products.map((p) => (
            <option key={p.slug} value={p.slug}>{p.labelName ? `${p.name} (${p.labelName})` : p.name}</option>
          ))}
          <option value={NOTIFY_ONLY}>Just notify me about new products</option>
        </select>
      </Field>
      <Field label="Jar size" error={errors.size}>
        <select name="size" value={size} onChange={(e) => setSize(e.target.value as JarSize)}>
          {JAR_SIZES.map((z) => <option key={z}>{z}</option>)}
        </select>
      </Field>
      <Field label="Quantity" error={errors.quantity} wide>
        <input name="quantity" type="number" min={1} max={500} defaultValue={1} inputMode="numeric" aria-invalid={!!errors.quantity} />
      </Field>
      <Field label="Message (optional)" wide>
        <textarea name="message" placeholder="Delivery city, gifting, bulk orders…" maxLength={1000} />
      </Field>
      <Button type="submit" withArrow disabled={pending}>
        {pending ? "Sending…" : "Send enquiry"}
      </Button>
      <p className={s.status} role="status" aria-live="polite">{message}</p>
    </form>
  );
}

function Field({ label, error, wide, children }: { label: string; error?: string; wide?: boolean; children: React.ReactNode }) {
  return (
    <label className={cn(s.field, wide && s.wide)}>
      {label}
      {children}
      {error && <span className={s.error}>{error}</span>}
    </label>
  );
}

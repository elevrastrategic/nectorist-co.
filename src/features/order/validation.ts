import { JAR_SIZES, products } from "@/data/products";
import type { JarSize } from "@/types/product";

export const NOTIFY_ONLY = "notify";

export interface OrderEnquiry {
  name: string;
  contact: string;
  productSlug: string; // a product slug, or NOTIFY_ONLY
  size: JarSize;
  quantity: number;
  message: string;
}

export type FieldErrors = Partial<Record<keyof OrderEnquiry, string>>;

export type ValidationResult =
  | { ok: true; data: OrderEnquiry }
  | { ok: false; errors: FieldErrors };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^\+?[\d\s-]{7,15}$/;

/** Pure validation, shared by the server action and usable on the client. */
export function validateEnquiry(form: FormData): ValidationResult {
  const get = (k: string) => String(form.get(k) ?? "").trim();
  const errors: FieldErrors = {};

  const name = get("name");
  const contact = get("contact");
  const productSlug = get("product");
  const size = get("size") as JarSize;
  const quantity = Number.parseInt(get("quantity") || "1", 10);
  const message = get("message").slice(0, 1000);

  if (name.length < 2) errors.name = "Please tell us your name.";
  if (!EMAIL.test(contact) && !PHONE.test(contact)) errors.contact = "Add a valid phone number or email.";
  if (productSlug !== NOTIFY_ONLY && !products.some((p) => p.slug === productSlug)) errors.productSlug = "Choose a honey.";
  if (!JAR_SIZES.includes(size)) errors.size = "Choose a jar size.";
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 500) errors.quantity = "Quantity must be between 1 and 500.";

  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, data: { name, contact, productSlug, size, quantity, message } };
}

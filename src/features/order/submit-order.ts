import { getOrderService } from "./order-service";
import { validateEnquiry, type FieldErrors } from "./validation";

export type OrderFormState =
  | { status: "idle" }
  | { status: "invalid"; errors: FieldErrors }
  | { status: "received"; name: string }
  | { status: "not-configured"; name: string }
  | { status: "error" };

/** Validates the form and hands it to the order service. Runs in the browser. */
export async function submitOrder(_prev: OrderFormState, form: FormData): Promise<OrderFormState> {
  const result = validateEnquiry(form);
  if (!result.ok) return { status: "invalid", errors: result.errors };

  try {
    const outcome = await getOrderService().submit(result.data);
    return { status: outcome.status, name: result.data.name };
  } catch {
    return { status: "error" };
  }
}

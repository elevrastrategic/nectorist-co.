import "server-only";
import type { OrderEnquiry } from "./validation";

export type SubmitResult = { status: "received" } | { status: "not-configured" };

/**
 * Where order enquiries go. Swap the implementation for email (e.g. Resend),
 * WhatsApp, a Google Sheet or a shop platform without touching the UI.
 */
export interface OrderService {
  submit(enquiry: OrderEnquiry): Promise<SubmitResult>;
}

/** Default until a real channel is connected: accepts nothing and says so. */
class NotConfiguredOrderService implements OrderService {
  async submit(): Promise<SubmitResult> {
    return { status: "not-configured" };
  }
}

export function getOrderService(): OrderService {
  return new NotConfiguredOrderService();
}

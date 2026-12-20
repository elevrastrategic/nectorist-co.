import type { OrderEnquiry } from "./validation";

export type SubmitResult = { status: "received" } | { status: "not-configured" };

/**
 * Where order enquiries go. The site is static, so implementations run in the
 * browser and should call a third-party endpoint (form service, email API, etc.).
 * Swap the implementation for email (e.g. Resend),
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

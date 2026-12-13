/**
 * Shape of an order as the storefront hands it over at the end of checkout.
 *
 * There is no order backend or payment gateway connected yet, so the order is
 * only kept in sessionStorage to render the confirmation page. When a backend
 * is added, send this object to it instead (see placeOrder in checkout-form).
 */

export const ORDER_STORAGE_KEY = "nutrika.order.last";

export type OrderLine = {
  title: string;
  variant: string;
  sku: string;
  quantity: number;
  lineTotal: number;
};

export type Order = {
  reference: string;
  placedAt: string;
  email: string;
  phone: string;
  name: string;
  address: string[];
  country: string;
  paymentMethod: string;
  shippingLabel: string;
  lines: OrderLine[];
  subtotal: number;
  shipping: number;
  total: number;
};

/** Short human-friendly reference, e.g. NTK-7K2M9QX4. */
export function createReference(): string {
  const alphabet = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  let code = "";
  for (const byte of bytes) code += alphabet[byte % alphabet.length];
  return `NTK-${code}`;
}

export function parseOrder(raw: string | null): Order | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw);
    if (value && typeof value.reference === "string" && Array.isArray(value.lines)) {
      return value as Order;
    }
  } catch {
    // fall through
  }
  return null;
}

"use client";

import { useMemo, useSyncExternalStore } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { useHydrated } from "@/lib/cart-store";
import { formatMoney } from "@/lib/format";
import { ORDER_STORAGE_KEY, parseOrder } from "@/lib/order";
import { site } from "@/lib/site";

const subscribe = () => () => {};

export function OrderConfirmation() {
  const hydrated = useHydrated();
  const raw = useSyncExternalStore(
    subscribe,
    () => window.sessionStorage.getItem(ORDER_STORAGE_KEY),
    () => null,
  );
  const order = useMemo(() => parseOrder(raw), [raw]);

  if (!hydrated) {
    return <Container className="min-h-[60vh]" aria-busy="true" />;
  }

  if (!order) {
    return (
      <Container className="py-16 lg:py-24">
        <h1 className="display-1">No recent order.</h1>
        <p className="mt-6 max-w-[44ch] text-[1.0625rem] leading-relaxed text-muted">
          We could not find an order from this browser session. If you have a
          question about an order, write to {site.contact.email}.
        </p>
        <ButtonLink href="/products/nutrika" className="mt-8">
          Shop Nutrika
        </ButtonLink>
      </Container>
    );
  }

  const firstName = order.name.split(" ")[0];

  return (
    <Container className="py-14 lg:py-24">
      <p className="eyebrow text-brand-700">Order {order.reference}</p>
      <h1 className="display-1 mt-6">
        Thank you{firstName ? `, ${firstName}` : ""}.
      </h1>
      <p className="mt-6 max-w-[52ch] text-[1.0625rem] leading-relaxed text-muted">
        A summary of your order is below. Orders are dispatched within{" "}
        {site.shipping.processing}.
      </p>
      <p className="mt-6 max-w-[62ch] border-l-2 border-brand-700 bg-surface px-4 py-3 text-[0.8125rem] leading-relaxed text-body">
        This was a test order. The store is not yet connected to a payment
        gateway or order system, so no payment was taken and no confirmation
        email has been sent.
      </p>

      <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
        <section className="lg:col-span-7">
          <h2 className="display-3">Items</h2>
          <ul className="mt-5 border-t border-ink">
            {order.lines.map((line) => (
              <li
                key={line.sku}
                className="flex items-baseline justify-between gap-6 border-b border-line py-4 text-[0.9375rem]"
              >
                <span className="text-ink">
                  {line.title}, {line.variant}
                  {line.quantity > 1 ? ` x ${line.quantity}` : ""}
                </span>
                <span className="tabular-nums text-ink">
                  {formatMoney(line.lineTotal)}
                </span>
              </li>
            ))}
          </ul>
          <dl className="mt-5 space-y-2.5 text-[0.9375rem]">
            <div className="flex justify-between">
              <dt className="text-muted">Subtotal</dt>
              <dd className="tabular-nums text-ink">
                {formatMoney(order.subtotal)}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Shipping</dt>
              <dd className="tabular-nums text-ink">
                {formatMoney(order.shipping)}
              </dd>
            </div>
            <div className="flex items-baseline justify-between border-t border-line pt-4">
              <dt className="text-ink">Total</dt>
              <dd className="text-[1.25rem] font-medium tabular-nums text-ink">
                {formatMoney(order.total)}
              </dd>
            </div>
          </dl>
        </section>

        <section className="space-y-8 text-[0.9375rem] leading-relaxed lg:col-span-4 lg:col-start-9">
          <div>
            <h2 className="eyebrow font-sans text-muted">Delivering to</h2>
            <address className="mt-4 not-italic text-body">
              <p className="text-ink">{order.name}</p>
              {order.address.map((line) => (
                <p key={line}>{line}</p>
              ))}
              <p>{order.country}</p>
            </address>
          </div>
          <div>
            <h2 className="eyebrow font-sans text-muted">Delivery method</h2>
            <p className="mt-4 text-body">{order.shippingLabel}</p>
          </div>
          <div>
            <h2 className="eyebrow font-sans text-muted">Contact</h2>
            <p className="mt-4 break-words text-body">{order.email}</p>
            <p className="text-body">{order.phone}</p>
          </div>
          <div>
            <h2 className="eyebrow font-sans text-muted">Payment</h2>
            <p className="mt-4 text-body">{order.paymentMethod}</p>
          </div>
        </section>
      </div>

      <ButtonLink href="/" variant="outline" className="mt-14">
        Back to home
      </ButtonLink>
    </Container>
  );
}

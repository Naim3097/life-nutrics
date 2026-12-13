"use client";

import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { useCart, useHydrated } from "@/lib/cart-store";
import { formatMoney } from "@/lib/format";
import { site } from "@/lib/site";
import { CartLines } from "./cart-lines";

export function CartView() {
  const hydrated = useHydrated();
  const { items, subtotal, count } = useCart();

  return (
    <Container className="py-12 lg:py-20">
      <h1 className="display-1">Your cart</h1>

      {!hydrated ? (
        <div className="min-h-[40vh]" aria-busy="true" />
      ) : items.length === 0 ? (
        <div className="mt-10 border-t border-line pt-10">
          <p className="max-w-[40ch] text-[1.0625rem] leading-relaxed text-muted">
            Your cart is empty. Add a box of Nutrika to begin your daily
            routine.
          </p>
          <ButtonLink href="/products/nutrika" className="mt-8">
            Shop Nutrika
          </ButtonLink>
        </div>
      ) : (
        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="border-t border-ink lg:col-span-7">
            <CartLines items={items} />
          </div>

          <aside className="lg:col-span-5">
            <div className="bg-surface p-7 lg:sticky lg:top-28 lg:p-9">
              <h2 className="display-3">Summary</h2>
              <dl className="mt-6 space-y-3 text-[0.9375rem]">
                <div className="flex justify-between">
                  <dt className="text-muted">
                    Subtotal, {count} {count === 1 ? "item" : "items"}
                  </dt>
                  <dd className="tabular-nums text-ink">
                    {formatMoney(subtotal)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">Shipping</dt>
                  <dd className="text-ink">Calculated at checkout</dd>
                </div>
                <div className="flex items-baseline justify-between border-t border-line pt-4">
                  <dt className="text-ink">Total before shipping</dt>
                  <dd className="text-[1.25rem] font-medium tabular-nums text-ink">
                    {formatMoney(subtotal)}
                  </dd>
                </div>
              </dl>
              <ButtonLink href="/checkout" full size="lg" className="mt-8">
                Checkout
              </ButtonLink>
              <p className="mt-5 text-[0.8125rem] leading-relaxed text-muted">
                Orders are dispatched within {site.shipping.processing} to
                Malaysia, Singapore and Brunei.
              </p>
            </div>
          </aside>
        </div>
      )}
    </Container>
  );
}

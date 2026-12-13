"use client";

import { CloseIcon } from "@/components/icons";
import { ButtonLink } from "@/components/ui/button";
import { Sheet } from "@/components/ui/sheet";
import { cart, useCart, useCartDrawerOpen } from "@/lib/cart-store";
import { formatMoney } from "@/lib/format";
import { CartLines } from "./cart-lines";

export function CartDrawer() {
  const open = useCartDrawerOpen();
  const { items, subtotal, count } = useCart();

  return (
    <Sheet open={open} onClose={cart.close} label="Cart">
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-5 sm:px-6">
        <h2 className="font-display text-[1.25rem] text-ink">
          Cart
          <span className="ml-2 text-[0.875rem] tabular-nums text-muted">
            {count}
          </span>
        </h2>
        <button
          type="button"
          aria-label="Close cart"
          onClick={cart.close}
          className="-mr-2.5 grid h-11 w-11 place-items-center text-ink"
        >
          <CloseIcon />
        </button>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-1 flex-col items-start justify-center px-5 sm:px-6">
          <p className="font-display text-[1.75rem] font-light text-ink">
            Your cart is empty.
          </p>
          <p className="mt-3 text-[0.9375rem] text-muted">
            Add a box of Nutrika to begin your daily routine.
          </p>
          <ButtonLink
            href="/products/nutrika"
            onClick={cart.close}
            className="mt-8"
          >
            Shop Nutrika
          </ButtonLink>
        </div>
      ) : (
        <>
          <div className="flex-1 overflow-y-auto overscroll-contain px-5 sm:px-6">
            <CartLines items={items} onNavigate={cart.close} compact />
          </div>

          <div className="shrink-0 border-t border-line px-5 pb-6 pt-5 sm:px-6">
            <div className="flex items-baseline justify-between">
              <p className="text-[0.9375rem] text-ink">Subtotal</p>
              <p className="text-[1.0625rem] font-medium tabular-nums text-ink">
                {formatMoney(subtotal)}
              </p>
            </div>
            <p className="mt-1 text-[0.8125rem] text-muted">
              Shipping is calculated at checkout.
            </p>
            <div className="mt-5 grid gap-3">
              <ButtonLink href="/checkout" onClick={cart.close} full>
                Checkout
              </ButtonLink>
              <ButtonLink
                href="/cart"
                onClick={cart.close}
                variant="outline"
                full
              >
                View cart
              </ButtonLink>
            </div>
          </div>
        </>
      )}
    </Sheet>
  );
}

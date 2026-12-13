"use client";

import { BagIcon } from "@/components/icons";
import { cart, useCart } from "@/lib/cart-store";

export function CartButton() {
  const { count } = useCart();
  return (
    <button
      type="button"
      onClick={cart.open}
      aria-haspopup="dialog"
      aria-label={count === 1 ? "Cart, 1 item" : `Cart, ${count} items`}
      className="-mr-2 flex h-11 items-center gap-2 px-2 text-[0.875rem] text-ink transition-colors hover:text-brand-700"
    >
      <span className="hidden sm:inline">Cart</span>
      <BagIcon />
      <span className="min-w-[1ch] tabular-nums" aria-hidden="true">
        {count}
      </span>
    </button>
  );
}

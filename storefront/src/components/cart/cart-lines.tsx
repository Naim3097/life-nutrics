"use client";

import Image from "next/image";
import Link from "next/link";
import { Quantity } from "@/components/ui/quantity";
import { variantFacts } from "@/lib/catalog";
import { cart, MAX_QUANTITY, type CartItem } from "@/lib/cart-store";
import { formatMoney } from "@/lib/format";

export function CartLines({
  items,
  onNavigate,
  compact = false,
}: {
  items: CartItem[];
  onNavigate?: () => void;
  compact?: boolean;
}) {
  return (
    <ul className="divide-y divide-line">
      {items.map((item) => {
        const facts = variantFacts(item.product, item.variant);
        const image = item.product.images[0];
        return (
          <li key={item.variantId} className="flex gap-4 py-5 sm:gap-5">
            <Link
              href={`/products/${item.product.handle}`}
              onClick={onNavigate}
              className={
                compact
                  ? "relative block h-20 w-20 shrink-0 bg-brand-950"
                  : "relative block h-24 w-24 shrink-0 bg-brand-950 sm:h-28 sm:w-28"
              }
            >
              <Image
                src={image.src}
                alt=""
                fill
                sizes="112px"
                className="object-cover"
              />
            </Link>

            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <Link
                    href={`/products/${item.product.handle}`}
                    onClick={onNavigate}
                    className="font-display text-[1.125rem] text-ink hover:text-brand-700"
                  >
                    {item.product.title}
                  </Link>
                  <p className="mt-0.5 text-[0.8125rem] text-muted">
                    {item.variant.title}, {facts.sachets} sachets
                  </p>
                </div>
                <p className="shrink-0 text-[0.9375rem] font-medium tabular-nums text-ink">
                  {formatMoney(item.lineTotal)}
                </p>
              </div>

              <div className="mt-auto flex items-center justify-between pt-3">
                <Quantity
                  size="sm"
                  value={item.quantity}
                  max={MAX_QUANTITY}
                  onChange={(q) => cart.setQuantity(item.variantId, q)}
                  label={`Quantity for ${item.product.title}, ${item.variant.title}`}
                />
                <button
                  type="button"
                  onClick={() => cart.remove(item.variantId)}
                  className="link text-[0.8125rem] text-muted"
                >
                  Remove
                </button>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

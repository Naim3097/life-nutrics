"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Quantity } from "@/components/ui/quantity";
import { variantFacts, type Product } from "@/lib/catalog";
import { cart, MAX_QUANTITY } from "@/lib/cart-store";
import { cx, formatMoney } from "@/lib/format";

export function PurchasePanel({ product }: { product: Product }) {
  const [variantId, setVariantId] = useState(product.defaultVariantId);
  const [quantity, setQuantity] = useState(1);
  const [showBar, setShowBar] = useState(false);
  const actionsRef = useRef<HTMLDivElement>(null);

  const variant =
    product.variants.find((v) => v.id === variantId) ?? product.variants[0];
  const facts = variantFacts(product, variant);
  const total = variant.price * quantity;

  // On small screens, show a compact buy bar once the main button has
  // scrolled out of view above the viewport. A scroll listener is used
  // rather than IntersectionObserver so that jumps (anchor links, scroll to
  // top) are caught as well as gradual scrolling.
  useEffect(() => {
    const node = actionsRef.current;
    if (!node) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      setShowBar(node.getBoundingClientRect().bottom < 0);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const add = () => cart.add(variant.id, quantity);

  return (
    <div>
      <div className="flex items-baseline gap-3">
        <p className="font-display text-[2.25rem] font-light leading-none tracking-tight text-ink">
          {formatMoney(variant.price)}
        </p>
        {variant.compareAtPrice && (
          <p className="text-[1rem] text-muted line-through">
            <span className="sr-only">Usual price </span>
            {formatMoney(variant.compareAtPrice)}
          </p>
        )}
      </div>
      <p className="mt-2 text-[0.875rem] tabular-nums text-muted">
        {formatMoney(facts.perBox)} per box
        <span className="mx-2 text-line" aria-hidden="true">
          |
        </span>
        {formatMoney(facts.perDay)} per day
      </p>

      <fieldset className="mt-8">
        <legend className="eyebrow text-muted">Supply</legend>
        <div className="mt-4 grid gap-2.5">
          {product.variants.map((option) => {
            const optionFacts = variantFacts(product, option);
            const selected = option.id === variant.id;
            return (
              <label
                key={option.id}
                className={cx(
                  "flex cursor-pointer items-center gap-4 border px-4 py-3.5 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand-600",
                  selected
                    ? "border-ink bg-brand-50"
                    : "border-[#cfcdd8] hover:border-[#8f8da3]",
                )}
              >
                <input
                  type="radio"
                  name="variant"
                  value={option.id}
                  checked={selected}
                  onChange={() => setVariantId(option.id)}
                  className="sr-only"
                />
                <span
                  aria-hidden="true"
                  className={cx(
                    "grid h-[1.125rem] w-[1.125rem] shrink-0 place-items-center rounded-full border",
                    selected ? "border-ink" : "border-[#a3a1b3]",
                  )}
                >
                  <span
                    className={cx(
                      "h-2 w-2 rounded-full bg-ink transition-transform",
                      selected ? "scale-100" : "scale-0",
                    )}
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline gap-2.5">
                    <span className="text-[1rem] font-medium text-ink">
                      {option.title}
                    </span>
                    {optionFacts.saving > 0 && (
                      <span className="text-[0.75rem] font-medium text-brand-700">
                        Save {formatMoney(optionFacts.saving, { trimZeros: true })}
                      </span>
                    )}
                  </span>
                  <span className="block text-[0.8125rem] text-muted">
                    {optionFacts.sachets} sachets, {optionFacts.days}-day supply
                  </span>
                </span>
                <span className="text-right">
                  <span className="block text-[0.9375rem] font-medium tabular-nums text-ink">
                    {formatMoney(option.price)}
                  </span>
                  <span className="block text-[0.75rem] tabular-nums text-muted">
                    {formatMoney(optionFacts.perBox, { trimZeros: true })} / box
                  </span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div ref={actionsRef} className="mt-6 flex gap-3">
        <Quantity value={quantity} onChange={setQuantity} max={MAX_QUANTITY} />
        <Button className="min-w-0 flex-1 px-4 sm:px-7" onClick={add}>
          Add to cart
          <span className="hidden text-white/50 min-[26rem]:inline" aria-hidden="true">
            /
          </span>
          <span className="hidden tabular-nums min-[26rem]:inline">
            {formatMoney(total)}
          </span>
        </Button>
      </div>

      <div
        className={cx(
          "fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white px-5 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 transition-transform duration-300 lg:hidden",
          showBar ? "translate-y-0" : "translate-y-full",
        )}
        aria-hidden={!showBar}
        inert={!showBar}
      >
        <div className="flex items-center gap-4">
          <div className="min-w-0 flex-1">
            <p className="truncate text-[0.875rem] font-medium text-ink">
              {product.title}, {variant.title}
            </p>
            <p className="text-[0.8125rem] tabular-nums text-muted">
              {formatMoney(total)}
            </p>
          </div>
          <Button size="sm" className="h-11 px-6" onClick={add}>
            Add to cart
          </Button>
        </div>
      </div>
    </div>
  );
}

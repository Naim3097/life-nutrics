"use client";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { variantFacts, type Product } from "@/lib/catalog";
import { cart } from "@/lib/cart-store";
import { formatMoney } from "@/lib/format";

/** Three-up supply chooser used on the home page. */
export function SupplyCards({ product }: { product: Product }) {
  return (
    <section className="bg-surface py-20 lg:py-28" id="supply">
      <Container>
        <div className="max-w-[40rem]">
          <p className="eyebrow text-brand-700">Shop</p>
          <h2 className="display-2 mt-5">Choose your supply.</h2>
          <p className="mt-5 text-[1.0625rem] leading-relaxed text-muted">
            Every box holds 14 sachets. Larger supplies bring the price per box
            down.
          </p>
        </div>

        <ul className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-16">
          {product.variants.map((variant) => {
            const facts = variantFacts(product, variant);
            return (
              <li
                key={variant.id}
                className="flex flex-col border border-line bg-white p-7 lg:p-9"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="display-3">{variant.title}</h3>
                  {facts.saving > 0 && (
                    <p className="text-[0.8125rem] font-medium text-brand-700">
                      Save {formatMoney(facts.saving, { trimZeros: true })}
                    </p>
                  )}
                </div>
                <p className="mt-1.5 text-[0.9375rem] text-muted">
                  {facts.sachets} sachets, {facts.days} days
                </p>

                <div className="mt-10 flex items-baseline gap-3">
                  <p className="font-display text-[2.5rem] font-light leading-none tracking-tight text-ink">
                    {formatMoney(variant.price, { trimZeros: true })}
                  </p>
                  {variant.compareAtPrice && (
                    <p className="text-[0.9375rem] text-muted line-through">
                      <span className="sr-only">Usual price </span>
                      {formatMoney(variant.compareAtPrice, { trimZeros: true })}
                    </p>
                  )}
                </div>
                <p className="mt-2 text-[0.875rem] tabular-nums text-muted">
                  {formatMoney(facts.perBox)} per box
                </p>

                <Button
                  className="mt-9"
                  full
                  variant={variant.id === product.defaultVariantId ? "primary" : "outline"}
                  onClick={() => cart.add(variant.id, 1)}
                >
                  Add to cart
                </Button>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

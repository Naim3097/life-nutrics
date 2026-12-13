"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useId, useState, type ComponentProps, type FormEvent } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { variantFacts } from "@/lib/catalog";
import { cart, useCart, useHydrated, type CartItem } from "@/lib/cart-store";
import { cx, formatMoney } from "@/lib/format";
import { createReference, ORDER_STORAGE_KEY, type Order } from "@/lib/order";
import {
  countries,
  malaysianStates,
  shippingRateFor,
  type Country,
} from "@/lib/shipping";
import { site } from "@/lib/site";

const paymentMethods = [
  {
    id: "fpx",
    label: "Online banking (FPX)",
    note: "Pay from your Malaysian bank account.",
  },
  {
    id: "card",
    label: "Credit or debit card",
    note: "Visa and Mastercard.",
  },
  {
    id: "ewallet",
    label: "E-wallet",
    note: "Touch 'n Go eWallet, GrabPay and others.",
  },
];

const postcodeRules: Record<Country, { pattern: string; hint: string }> = {
  MY: { pattern: "\\d{5}", hint: "5 digits" },
  SG: { pattern: "\\d{6}", hint: "6 digits" },
  BN: { pattern: "[A-Za-z]{2}\\d{4}", hint: "for example BS8811" },
};

export function CheckoutForm() {
  const router = useRouter();
  const hydrated = useHydrated();
  const { items, subtotal } = useCart();
  const [country, setCountry] = useState<Country>("MY");
  const [region, setRegion] = useState("");
  const [payment, setPayment] = useState(paymentMethods[0].id);
  const [placing, setPlacing] = useState(false);

  const rate = shippingRateFor(country, region);
  const total = subtotal + rate.price;

  function placeOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (placing || items.length === 0) return;
    const data = new FormData(event.currentTarget);
    const text = (name: string) => String(data.get(name) ?? "").trim();

    const order: Order = {
      reference: createReference(),
      placedAt: new Date().toISOString(),
      email: text("email"),
      phone: text("phone"),
      name: text("name"),
      address: [
        text("address1"),
        text("address2"),
        [text("postcode"), text("city")].filter(Boolean).join(" "),
        country === "MY" ? region : "",
      ].filter(Boolean),
      country: countries.find((c) => c.code === country)?.name ?? country,
      paymentMethod:
        paymentMethods.find((m) => m.id === payment)?.label ?? payment,
      shippingLabel: `${rate.label}, ${rate.carrier}`,
      lines: items.map((item) => ({
        title: item.product.title,
        variant: item.variant.title,
        sku: item.variant.sku,
        quantity: item.quantity,
        lineTotal: item.lineTotal,
      })),
      subtotal,
      shipping: rate.price,
      total,
    };

    // Integration point: send `order` to the commerce backend and redirect to
    // the payment gateway here. Until then it is kept for the confirmation
    // page only and nothing is charged.
    setPlacing(true);
    window.sessionStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(order));
    cart.clear();
    router.push("/order/confirmed");
  }

  if (!hydrated || placing) {
    return (
      <Container className="py-16 lg:py-24">
        <p className="min-h-[50vh] text-[1.0625rem] text-muted" aria-live="polite">
          {placing ? "Placing your order." : ""}
        </p>
      </Container>
    );
  }

  if (items.length === 0) {
    return (
      <Container className="py-16 lg:py-24">
        <h1 className="display-1">Checkout</h1>
        <p className="mt-6 max-w-[40ch] text-[1.0625rem] leading-relaxed text-muted">
          There is nothing to check out yet. Add Nutrika to your cart first.
        </p>
        <ButtonLink href="/products/nutrika" className="mt-8">
          Shop Nutrika
        </ButtonLink>
      </Container>
    );
  }

  const postcode = postcodeRules[country];

  return (
    <Container className="py-10 lg:py-16">
      <h1 className="display-2">Checkout</h1>

      <div className="mt-8 grid gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-16">
        <aside className="lg:order-2 lg:col-span-5">
          <details className="group border border-line lg:hidden">
            <summary className="flex items-center justify-between px-4 py-4 text-[0.9375rem] text-ink">
              <span className="link">Order summary</span>
              <span className="font-medium tabular-nums">{formatMoney(total)}</span>
            </summary>
            <div className="border-t border-line px-4 pb-5">
              <Summary items={items} subtotal={subtotal} shipping={rate.price} total={total} />
            </div>
          </details>
          <div className="hidden bg-surface p-9 lg:sticky lg:top-10 lg:block">
            <h2 className="display-3">Order summary</h2>
            <Summary items={items} subtotal={subtotal} shipping={rate.price} total={total} />
          </div>
        </aside>

        <form onSubmit={placeOrder} className="lg:order-1 lg:col-span-7">
          <Section number="1" title="Contact">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="Email"
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                required
              />
              <Field
                label="Mobile number"
                name="phone"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                pattern="[0-9+\-\s\(\)]{7,20}"
                title="Enter a phone number, for example +60 12 345 6789"
                required
              />
            </div>
          </Section>

          <Section number="2" title="Delivery address">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="checkout-country"
                  className="mb-1.5 block text-[0.8125rem] text-body"
                >
                  Country
                </label>
                <select
                  id="checkout-country"
                  name="country"
                  className="field"
                  autoComplete="country"
                  value={country}
                  onChange={(e) => {
                    setCountry(e.target.value as Country);
                    setRegion("");
                  }}
                >
                  {countries.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <Field
                label="Full name"
                name="name"
                autoComplete="name"
                required
                className="sm:col-span-2"
              />
              <Field
                label="Address"
                name="address1"
                autoComplete="address-line1"
                required
                className="sm:col-span-2"
              />
              <Field
                label="Apartment, unit or floor"
                name="address2"
                autoComplete="address-line2"
                optional
                className="sm:col-span-2"
              />
              <Field
                label="Postcode"
                name="postcode"
                autoComplete="postal-code"
                pattern={postcode.pattern}
                title={`Postcode, ${postcode.hint}`}
                inputMode={country === "BN" ? "text" : "numeric"}
                required
              />
              <Field
                label="City"
                name="city"
                autoComplete="address-level2"
                required
              />
              {country === "MY" && (
                <div className="sm:col-span-2">
                  <label
                    htmlFor="checkout-state"
                    className="mb-1.5 block text-[0.8125rem] text-body"
                  >
                    State
                  </label>
                  <select
                    id="checkout-state"
                    name="state"
                    className="field"
                    autoComplete="address-level1"
                    required
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                  >
                    <option value="" disabled>
                      Select a state
                    </option>
                    {malaysianStates.map((state) => (
                      <option key={state} value={state}>
                        {state}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          </Section>

          <Section number="3" title="Delivery method">
            <div className="flex items-start justify-between gap-6 border border-ink bg-brand-50 px-4 py-4">
              <div>
                <p className="text-[0.9375rem] font-medium text-ink">
                  {rate.label}
                </p>
                <p className="mt-0.5 text-[0.8125rem] text-muted">
                  {rate.carrier}. Dispatched within {site.shipping.processing},
                  with tracking sent by email.
                </p>
              </div>
              <p className="shrink-0 text-[0.9375rem] font-medium tabular-nums text-ink">
                {formatMoney(rate.price)}
              </p>
            </div>
          </Section>

          <Section number="4" title="Payment">
            <fieldset>
              <legend className="sr-only">Payment method</legend>
              <div className="grid gap-2.5">
                {paymentMethods.map((method) => {
                  const selected = method.id === payment;
                  return (
                    <label
                      key={method.id}
                      className={cx(
                        "flex cursor-pointer items-center gap-4 border px-4 py-3.5 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand-600",
                        selected
                          ? "border-ink bg-brand-50"
                          : "border-[#cfcdd8] hover:border-[#8f8da3]",
                      )}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={method.id}
                        checked={selected}
                        onChange={() => setPayment(method.id)}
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
                      <span>
                        <span className="block text-[0.9375rem] font-medium text-ink">
                          {method.label}
                        </span>
                        <span className="block text-[0.8125rem] text-muted">
                          {method.note}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
            <p className="mt-4 border-l-2 border-brand-700 bg-surface px-4 py-3 text-[0.8125rem] leading-relaxed text-body">
              Payments are not connected yet. Placing an order here creates a
              test order only, and no charge is made.
            </p>
          </Section>

          <div className="mt-10 border-t border-line pt-8">
            <Button type="submit" size="lg" full>
              Place order
              <span className="text-white/50" aria-hidden="true">
                /
              </span>
              <span className="tabular-nums">{formatMoney(total)}</span>
            </Button>
            <p className="mt-4 text-[0.8125rem] leading-relaxed text-muted">
              By placing your order you agree to our shipping and returns
              policy.
            </p>
          </div>
        </form>
      </div>
    </Container>
  );
}

function Section({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-line py-8 first:border-t-0 first:pt-0">
      <h2 className="mb-6 flex items-baseline gap-4">
        <span className="font-sans text-[0.8125rem] tabular-nums text-muted">
          {number.padStart(2, "0")}
        </span>
        <span className="display-3">{title}</span>
      </h2>
      {children}
    </section>
  );
}

function Field({
  label,
  optional,
  className,
  ...props
}: ComponentProps<"input"> & { label: string; optional?: boolean }) {
  const id = useId();
  return (
    <div className={className}>
      <div className="mb-1.5 flex justify-between text-[0.8125rem] text-body">
        <label htmlFor={id}>{label}</label>
        {optional && <span className="text-muted">Optional</span>}
      </div>
      <input id={id} className="field" {...props} />
    </div>
  );
}

function Summary({
  items,
  subtotal,
  shipping,
  total,
}: {
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
}) {
  return (
    <>
      <ul className="mt-5 divide-y divide-line border-y border-line">
        {items.map((item) => {
          const facts = variantFacts(item.product, item.variant);
          return (
            <li key={item.variantId} className="flex items-center gap-4 py-4">
              <div className="relative h-16 w-16 shrink-0 bg-brand-950">
                <Image
                  src={item.product.images[0].src}
                  alt=""
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[0.9375rem] font-medium text-ink">
                  {item.product.title}
                </p>
                <p className="text-[0.8125rem] text-muted">
                  {item.variant.title}, {facts.sachets} sachets
                  {item.quantity > 1 ? ` x ${item.quantity}` : ""}
                </p>
              </div>
              <p className="text-[0.9375rem] tabular-nums text-ink">
                {formatMoney(item.lineTotal)}
              </p>
            </li>
          );
        })}
      </ul>
      <dl className="mt-5 space-y-2.5 text-[0.9375rem]">
        <div className="flex justify-between">
          <dt className="text-muted">Subtotal</dt>
          <dd className="tabular-nums text-ink">{formatMoney(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">Shipping</dt>
          <dd className="tabular-nums text-ink">{formatMoney(shipping)}</dd>
        </div>
        <div className="flex items-baseline justify-between border-t border-line pt-4">
          <dt className="text-ink">Total</dt>
          <dd className="text-[1.25rem] font-medium tabular-nums text-ink">
            {formatMoney(total)}
          </dd>
        </div>
      </dl>
    </>
  );
}

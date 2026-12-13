"use client";

/**
 * Client-side cart held in a small external store and persisted to
 * localStorage. Components read it with useSyncExternalStore, so the server
 * render and first client render agree (empty cart) and the saved cart
 * appears right after hydration without a mismatch.
 *
 * When a commerce backend is connected, replace the bodies of the actions
 * below with calls to its cart API; the hooks and components stay the same.
 */

import { useMemo, useSyncExternalStore } from "react";
import { getVariant, type Product, type ProductVariant } from "./catalog";

export type CartLine = { variantId: string; quantity: number };

export type CartItem = CartLine & {
  product: Product;
  variant: ProductVariant;
  lineTotal: number;
};

const STORAGE_KEY = "nutrika.cart.v1";
export const MAX_QUANTITY = 20;
const EMPTY: CartLine[] = [];

let lines: CartLine[] = EMPTY;
let drawerOpen = false;
let started = false;
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

function readStorage(): CartLine[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return EMPTY;
    const clean: CartLine[] = [];
    for (const entry of parsed) {
      if (
        entry &&
        typeof entry.variantId === "string" &&
        Number.isInteger(entry.quantity) &&
        entry.quantity > 0 &&
        getVariant(entry.variantId)
      ) {
        clean.push({
          variantId: entry.variantId,
          quantity: Math.min(entry.quantity, MAX_QUANTITY),
        });
      }
    }
    return clean.length ? clean : EMPTY;
  } catch {
    return EMPTY;
  }
}

function persist() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  } catch {
    // Storage can be unavailable (private mode, quota). The cart still works
    // for the current visit.
  }
}

function start() {
  if (started) return;
  started = true;
  lines = readStorage();
  // Keep several open tabs in step with each other.
  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY) {
      lines = readStorage();
      emit();
    }
  });
}

function subscribe(listener: () => void) {
  start();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function commit(next: CartLine[]) {
  lines = next.length ? next : EMPTY;
  persist();
  emit();
}

function clamp(quantity: number) {
  return Math.max(1, Math.min(MAX_QUANTITY, Math.round(quantity)));
}

export const cart = {
  add(variantId: string, quantity = 1) {
    if (!getVariant(variantId)) return;
    const existing = lines.find((l) => l.variantId === variantId);
    drawerOpen = true;
    commit(
      existing
        ? lines.map((l) =>
            l.variantId === variantId
              ? { ...l, quantity: clamp(l.quantity + quantity) }
              : l,
          )
        : [...lines, { variantId, quantity: clamp(quantity) }],
    );
  },
  setQuantity(variantId: string, quantity: number) {
    commit(
      lines.map((l) =>
        l.variantId === variantId ? { ...l, quantity: clamp(quantity) } : l,
      ),
    );
  },
  remove(variantId: string) {
    commit(lines.filter((l) => l.variantId !== variantId));
  },
  clear() {
    commit(EMPTY);
  },
  open() {
    if (drawerOpen) return;
    drawerOpen = true;
    emit();
  },
  close() {
    if (!drawerOpen) return;
    drawerOpen = false;
    emit();
  },
};

export function summarise(source: CartLine[]) {
  const items: CartItem[] = [];
  let subtotal = 0;
  let count = 0;
  for (const line of source) {
    const found = getVariant(line.variantId);
    if (!found) continue;
    const lineTotal = found.variant.price * line.quantity;
    items.push({ ...line, ...found, lineTotal });
    subtotal += lineTotal;
    count += line.quantity;
  }
  return { items, subtotal, count };
}

export function useCart() {
  const current = useSyncExternalStore(
    subscribe,
    () => lines,
    () => EMPTY,
  );
  return useMemo(() => summarise(current), [current]);
}

export function useCartDrawerOpen() {
  return useSyncExternalStore(
    subscribe,
    () => drawerOpen,
    () => false,
  );
}

const noop = () => () => {};

/** False on the server and during hydration, true afterwards. */
export function useHydrated() {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
}

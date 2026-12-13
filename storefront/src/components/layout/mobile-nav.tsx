"use client";

import Link from "next/link";
import { useState } from "react";
import { CloseIcon, MenuIcon } from "@/components/icons";
import { Sheet } from "@/components/ui/sheet";
import { mainNav, site } from "@/lib/site";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className="-ml-2.5 grid h-11 w-11 place-items-center text-ink"
      >
        <MenuIcon />
      </button>

      <Sheet open={open} onClose={close} label="Menu" side="left">
        <div className="flex h-16 items-center justify-between border-b border-line px-5">
          <span className="wordmark text-[1.125rem] text-ink">{site.name}</span>
          <button
            type="button"
            aria-label="Close menu"
            onClick={close}
            className="-mr-2.5 grid h-11 w-11 place-items-center text-ink"
          >
            <CloseIcon />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-4">
          <ul>
            {mainNav.map((item) => (
              <li key={item.href} className="border-b border-line">
                <Link
                  href={item.href}
                  onClick={close}
                  className="block py-5 font-display text-[1.75rem] font-light text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-8 space-y-4 text-[0.9375rem] text-muted">
            <li>
              <Link href="/shipping-returns" onClick={close}>
                Shipping and returns
              </Link>
            </li>
            <li>
              <Link href="/contact" onClick={close}>
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <div className="border-t border-line px-5 py-5 text-[0.8125rem] leading-relaxed text-muted">
          <p>{site.contact.phone}</p>
          <p>{site.contact.email}</p>
        </div>
      </Sheet>
    </div>
  );
}

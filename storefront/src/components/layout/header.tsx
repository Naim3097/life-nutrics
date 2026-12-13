import Link from "next/link";
import { CartButton } from "@/components/cart/cart-button";
import { Container } from "@/components/ui/container";
import { mainNav, site } from "@/lib/site";
import { MobileNav } from "./mobile-nav";

export function AnnouncementBar() {
  return (
    <div className="bg-brand-950 text-white">
      <Container className="flex h-9 items-center justify-center text-center text-[0.75rem] tracking-wide">
        <p>
          Delivery across Malaysia, Singapore and Brunei
          <span className="hidden sm:inline">
            <span className="mx-3 text-white/40" aria-hidden="true">
              /
            </span>
            Orders dispatched within {site.shipping.processing}
          </span>
        </p>
      </Container>
    </div>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <Container className="grid h-16 grid-cols-[1fr_auto_1fr] items-center lg:h-[4.5rem]">
        <div className="flex items-center">
          <MobileNav />
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-9 text-[0.875rem] text-ink">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="relative py-2 transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-ink after:transition-transform after:duration-300 hover:after:scale-x-100"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <Link
          href="/"
          aria-label={`${site.name} home`}
          className="wordmark text-[1.125rem] text-ink lg:text-[1.25rem]"
        >
          {site.name}
        </Link>

        <div className="flex items-center justify-end">
          <CartButton />
        </div>
      </Container>
    </header>
  );
}

/** Reduced header for checkout: fewer exits, same identity. */
export function CheckoutHeader() {
  return (
    <header className="border-b border-line bg-white">
      <Container className="grid h-16 grid-cols-[1fr_auto_1fr] items-center lg:h-[4.5rem]">
        <Link href="/cart" className="link justify-self-start text-[0.875rem] text-ink">
          Back to cart
        </Link>
        <Link
          href="/"
          aria-label={`${site.name} home`}
          className="wordmark text-[1.125rem] text-ink lg:text-[1.25rem]"
        >
          {site.name}
        </Link>
        <p className="justify-self-end text-[0.875rem] text-muted">Checkout</p>
      </Container>
    </header>
  );
}

import Link from "next/link";
import { Container } from "@/components/ui/container";
import { footerNav, site } from "@/lib/site";

export function Footer({ minimal = false }: { minimal?: boolean }) {
  if (minimal) {
    return (
      <footer className="border-t border-line">
        <Container className="flex flex-col gap-3 py-8 text-[0.8125rem] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {site.copyrightYear} {site.legalName}
          </p>
          <ul className="flex gap-6">
            <li>
              <Link href="/shipping-returns" className="hover:text-ink">
                Shipping and returns
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-ink">
                Contact
              </Link>
            </li>
          </ul>
        </Container>
      </footer>
    );
  }

  return (
    <footer className="bg-ink text-white">
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <p className="wordmark text-[1.375rem]">{site.name}</p>
            <p className="mt-5 max-w-[34ch] text-[0.9375rem] leading-relaxed text-white/65">
              A functional food by {site.maker}. Eighteen selected ingredients
              in one daily sachet.
            </p>
            <address className="mt-8 space-y-1 text-[0.875rem] not-italic leading-relaxed text-white/65">
              {site.contact.address.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </address>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-[1fr_1fr_1fr_auto] lg:col-span-7 lg:col-start-6">
            {footerNav.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <h2 className="eyebrow font-sans text-white/50">{group.title}</h2>
                <ul className="mt-5 space-y-3 text-[0.9375rem]">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-white/85 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
            <div className="col-span-2 sm:col-span-1">
              <h2 className="eyebrow font-sans text-white/50">Contact</h2>
              <ul className="mt-5 space-y-3 text-[0.9375rem]">
                <li>
                  <a
                    href={site.contact.phoneHref}
                    className="text-white/85 transition-colors hover:text-white"
                  >
                    {site.contact.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${site.contact.email}`}
                    className="text-white/85 transition-colors hover:text-white"
                  >
                    {site.contact.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-white/15 pt-8">
          <p className="max-w-[88ch] text-[0.8125rem] leading-relaxed text-white/50">
            Nutrika is a functional food and not a medicine. It is not intended
            to diagnose, treat, cure or prevent any disease. If you are
            pregnant, nursing, taking medication or managing a medical
            condition, speak to a healthcare professional before use.
          </p>
          <p className="mt-6 text-[0.8125rem] text-white/50">
            &copy; {site.copyrightYear} {site.legalName}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}

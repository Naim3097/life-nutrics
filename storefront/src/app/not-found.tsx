import type { Metadata } from "next";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { Footer } from "@/components/layout/footer";
import { AnnouncementBar, Header } from "@/components/layout/header";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main id="main" className="flex-1">
        <Container className="py-24 lg:py-36">
          <p className="eyebrow text-brand-700">Error 404</p>
          <h1 className="display-1 mt-6">This page is not here.</h1>
          <p className="mt-6 max-w-[44ch] text-[1.0625rem] leading-relaxed text-muted">
            The link may be out of date, or the page may have moved.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/">Back to home</ButtonLink>
            <ButtonLink href="/products/nutrika" variant="outline">
              Shop Nutrika
            </ButtonLink>
          </div>
        </Container>
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}

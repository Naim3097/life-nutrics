import { Footer } from "@/components/layout/footer";
import { CheckoutHeader } from "@/components/layout/header";

export default function CheckoutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <CheckoutHeader />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer minimal />
    </>
  );
}

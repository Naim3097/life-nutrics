import type { ReactNode } from "react";
import { Container } from "./container";

/** Title block shared by the content pages. */
export function PageHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <header className="border-b border-line">
      <Container className="grid gap-6 py-14 lg:grid-cols-12 lg:gap-10 lg:py-20">
        <div className="lg:col-span-7">
          <p className="eyebrow text-brand-700">{eyebrow}</p>
          <h1 className="display-1 mt-6">{title}</h1>
        </div>
        {children && (
          <div className="max-w-[48ch] self-end text-[1.0625rem] leading-relaxed text-muted lg:col-span-5">
            {children}
          </div>
        )}
      </Container>
    </header>
  );
}

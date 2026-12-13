import type { ReactNode } from "react";
import { PlusIcon } from "@/components/icons";
import { cx } from "@/lib/format";

/**
 * Accordion built on native <details>, so it works without JavaScript and is
 * keyboard accessible by default. Items sharing a `group` close each other.
 */
export function Accordion({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cx("border-t border-line", className)}>{children}</div>
  );
}

export function AccordionItem({
  title,
  children,
  group,
  defaultOpen,
}: {
  title: string;
  children: ReactNode;
  group?: string;
  defaultOpen?: boolean;
}) {
  return (
    <details name={group} open={defaultOpen} className="border-b border-line">
      <summary className="flex items-center justify-between gap-6 py-5 text-left text-[1.0625rem] text-ink transition-colors hover:text-brand-700">
        <span>{title}</span>
        <PlusIcon className="disclosure-icon shrink-0" width={18} height={18} />
      </summary>
      <div className="max-w-[62ch] space-y-3 pb-6 pr-8 text-[0.9375rem] leading-relaxed text-muted">
        {children}
      </div>
    </details>
  );
}

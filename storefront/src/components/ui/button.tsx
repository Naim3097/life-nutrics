import Link from "next/link";
import type { ComponentProps } from "react";
import { cx } from "@/lib/format";

type Variant = "primary" | "outline" | "inverse" | "outline-inverse";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2.5 whitespace-nowrap text-[0.8125rem] font-medium uppercase tracking-[0.12em] transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-white hover:bg-brand-800",
  outline: "border border-ink text-ink hover:bg-ink hover:text-white",
  inverse: "bg-white text-ink hover:bg-brand-100",
  "outline-inverse":
    "border border-white/45 text-white hover:border-white hover:bg-white hover:text-ink",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-5",
  md: "h-12 px-7",
  lg: "h-14 px-9",
};

type StyleProps = { variant?: Variant; size?: Size; full?: boolean };

export function buttonClass({
  variant = "primary",
  size = "md",
  full,
}: StyleProps = {}) {
  return cx(base, variants[variant], sizes[size], full && "w-full");
}

export function Button({
  variant,
  size,
  full,
  className,
  type = "button",
  ...props
}: ComponentProps<"button"> & StyleProps) {
  return (
    <button
      type={type}
      className={cx(buttonClass({ variant, size, full }), className)}
      {...props}
    />
  );
}

export function ButtonLink({
  variant,
  size,
  full,
  className,
  ...props
}: ComponentProps<typeof Link> & StyleProps) {
  return (
    <Link
      className={cx(buttonClass({ variant, size, full }), className)}
      {...props}
    />
  );
}

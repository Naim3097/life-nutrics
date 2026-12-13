"use client";

import { MinusIcon, PlusIcon } from "@/components/icons";
import { cx } from "@/lib/format";

type Props = {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  size?: "sm" | "md";
  label?: string;
};

export function Quantity({
  value,
  onChange,
  min = 1,
  max = 20,
  size = "md",
  label = "Quantity",
}: Props) {
  const cell = size === "sm" ? "h-9 w-9" : "h-12 w-12";
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex items-stretch border border-[#cfcdd8]"
    >
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
        className={cx(
          cell,
          "grid place-items-center text-ink transition-colors hover:bg-surface disabled:text-[#b9b8c4] disabled:hover:bg-transparent",
        )}
      >
        <MinusIcon width={16} height={16} />
      </button>
      <span
        aria-live="polite"
        className={cx(
          "grid min-w-9 place-items-center px-1 text-sm font-medium tabular-nums text-ink",
        )}
      >
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
        className={cx(
          cell,
          "grid place-items-center text-ink transition-colors hover:bg-surface disabled:text-[#b9b8c4] disabled:hover:bg-transparent",
        )}
      >
        <PlusIcon width={16} height={16} />
      </button>
    </div>
  );
}

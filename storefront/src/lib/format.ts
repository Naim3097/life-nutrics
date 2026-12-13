/** Formats an amount in sen as Malaysian ringgit, e.g. 18000 -> "RM180.00". */
export function formatMoney(sen: number, opts?: { trimZeros?: boolean }): string {
  const value = sen / 100;
  const whole = Number.isInteger(value);
  const text = value.toLocaleString("en-MY", {
    minimumFractionDigits: opts?.trimZeros && whole ? 0 : 2,
    maximumFractionDigits: 2,
  });
  return `RM${text}`;
}

export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

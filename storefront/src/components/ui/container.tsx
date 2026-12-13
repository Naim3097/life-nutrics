import type { ComponentProps } from "react";
import { cx } from "@/lib/format";

export function Container({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cx(
        "mx-auto w-full max-w-[82rem] px-5 sm:px-8 lg:px-12",
        className,
      )}
      {...props}
    />
  );
}

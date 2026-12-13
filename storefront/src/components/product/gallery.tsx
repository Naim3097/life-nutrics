"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProductImage } from "@/lib/catalog";
import { cx } from "@/lib/format";

export function Gallery({ images }: { images: ProductImage[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col gap-3 lg:flex-row-reverse lg:gap-4">
      <div className="relative aspect-square flex-1 overflow-hidden bg-brand-950">
        {images.map((image, i) => (
          <Image
            key={image.src}
            src={image.src}
            alt={image.alt}
            fill
            preload={i === 0}
            fetchPriority={i === 0 ? "high" : undefined}
            quality={85}
            sizes="(min-width: 1312px) 500px, (min-width: 1024px) 40vw, 100vw"
            aria-hidden={i !== active}
            className={cx(
              "object-cover transition-opacity duration-300",
              i === active ? "opacity-100" : "opacity-0",
            )}
          />
        ))}
      </div>

      {images.length > 1 && (
        <ul className="flex gap-3 lg:flex-col" aria-label="Product images">
          {images.map((image, i) => (
            <li key={image.src}>
              <button
                type="button"
                aria-label={`Show image ${i + 1} of ${images.length}`}
                aria-current={i === active}
                onClick={() => setActive(i)}
                className={cx(
                  "relative block h-16 w-16 overflow-hidden border bg-surface transition-colors lg:h-20 lg:w-20",
                  i === active
                    ? "border-ink"
                    : "border-transparent hover:border-[#a3a1b3]",
                )}
              >
                <Image
                  src={image.src}
                  alt=""
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

import type { MetadataRoute } from "next";
import { listProducts } from "@/lib/catalog";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/ingredients", "/about", "/faq", "/shipping-returns", "/contact"];
  return [
    ...pages.map((path) => ({
      url: `${site.url}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.6,
    })),
    ...listProducts().map((product) => ({
      url: `${site.url}/products/${product.handle}`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
  ];
}

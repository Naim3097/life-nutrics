/**
 * Product catalogue.
 *
 * The shapes follow Medusa's product / variant model (handle, variants, prices
 * in the smallest currency unit) so this module can later be replaced by calls
 * to a Medusa Store API without touching the components.
 *
 * PRICES ARE PLACEHOLDERS. RM180 per box and RM320 for two boxes are the
 * figures listed by a Malaysian reseller at the time of writing; the four-box
 * price is an assumption. Confirm all three before launch.
 */

export type ProductImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ProductVariant = {
  id: string;
  sku: string;
  title: string;
  boxes: number;
  /** Price in sen. */
  price: number;
  /** Price in sen before the bundle saving, if any. */
  compareAtPrice?: number;
};

export type Product = {
  id: string;
  handle: string;
  title: string;
  subtitle: string;
  summary: string;
  description: string[];
  flavour: string;
  sachetWeight: string;
  sachetsPerBox: number;
  allergens: string;
  images: ProductImage[];
  variants: ProductVariant[];
  defaultVariantId: string;
};

const nutrika: Product = {
  id: "prod_nutrika",
  handle: "nutrika",
  title: "Nutrika",
  subtitle:
    "Botanical beverage mix powder of blackcurrant and peach with sakura, moringa and fish collagen",
  summary:
    "A daily functional food with 18 selected ingredients in a 3 g sachet.",
  description: [
    "Nutrika is a functional food from Life Nutrics, formulated with 18 selected ingredients and made using food technologies from France and Japan.",
    "Each box holds 14 single-serve sachets of fine blackcurrant and peach powder. One sachet a day is all the routine asks of you.",
  ],
  flavour: "Blackcurrant and peach",
  sachetWeight: "3 g",
  sachetsPerBox: 14,
  allergens: "Contains fish (collagen).",
  images: [
    {
      src: "/images/nutrika-podium.jpg",
      alt: "Two boxes of Nutrika functional food on a violet display stand",
      width: 894,
      height: 894,
    },
    {
      src: "/images/nutrika-lifestyle.jpg",
      alt: "A box of Nutrika beside a single 3 g sachet on a wooden table",
      width: 1108,
      height: 1108,
    },
  ],
  variants: [
    {
      id: "variant_nutrika_1",
      sku: "NTK-14S-1",
      title: "1 box",
      boxes: 1,
      price: 18000,
    },
    {
      id: "variant_nutrika_2",
      sku: "NTK-14S-2",
      title: "2 boxes",
      boxes: 2,
      price: 32000,
      compareAtPrice: 36000,
    },
    {
      id: "variant_nutrika_4",
      sku: "NTK-14S-4",
      title: "4 boxes",
      boxes: 4,
      price: 60000,
      compareAtPrice: 72000,
    },
  ],
  defaultVariantId: "variant_nutrika_2",
};

const products: Product[] = [nutrika];

export function listProducts(): Product[] {
  return products;
}

export function getProduct(handle: string): Product | undefined {
  return products.find((p) => p.handle === handle);
}

export function getVariant(
  variantId: string,
): { product: Product; variant: ProductVariant } | undefined {
  for (const product of products) {
    const variant = product.variants.find((v) => v.id === variantId);
    if (variant) return { product, variant };
  }
  return undefined;
}

/** Derived facts used in variant pickers and summaries. */
export function variantFacts(product: Product, variant: ProductVariant) {
  const sachets = variant.boxes * product.sachetsPerBox;
  return {
    sachets,
    days: sachets,
    perBox: Math.round(variant.price / variant.boxes),
    perDay: Math.round(variant.price / sachets),
    saving: variant.compareAtPrice
      ? variant.compareAtPrice - variant.price
      : 0,
  };
}

export const featuredProduct = nutrika;

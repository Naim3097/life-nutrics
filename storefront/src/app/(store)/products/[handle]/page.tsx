import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Gallery } from "@/components/product/gallery";
import { IngredientList } from "@/components/product/ingredient-list";
import { PurchasePanel } from "@/components/product/purchase-panel";
import { FaqTeaser, FocusAreas } from "@/components/sections/home";
import { Accordion, AccordionItem } from "@/components/ui/accordion";
import { Container } from "@/components/ui/container";
import { getProduct, listProducts } from "@/lib/catalog";
import { site } from "@/lib/site";

type Props = { params: Promise<{ handle: string }> };

// Every product page is fully prerendered; nothing renders per request.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return listProducts().map((product) => ({ handle: product.handle }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { handle } = await params;
  const product = getProduct(handle);
  if (!product) return {};
  return {
    title: {
      absolute: `${product.title} functional food by ${site.maker}, ${product.sachetsPerBox} x ${product.sachetWeight} sachets`,
    },
    description: `${product.subtitle}. ${product.sachetsPerBox} sachets of ${product.sachetWeight} per box.`,
    alternates: { canonical: `/products/${product.handle}` },
    openGraph: {
      title: `${product.title} | ${site.maker}`,
      description: product.summary,
      url: `/products/${product.handle}`,
    },
  };
}

export default function ProductPage({ params }: Props) {
  return (
    <Suspense fallback={<div className="min-h-[70vh]" />}>
      <ProductView params={params} />
    </Suspense>
  );
}

async function ProductView({ params }: Props) {
  const { handle } = await params;
  const product = getProduct(handle);
  if (!product) notFound();

  const prices = product.variants.map((v) => v.price / 100);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description.join(" "),
    image: product.images.map((image) => new URL(image.src, site.url).href),
    brand: { "@type": "Brand", name: site.maker },
    category: "Functional food",
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: site.currency,
      lowPrice: Math.min(...prices).toFixed(2),
      highPrice: Math.max(...prices).toFixed(2),
      offerCount: product.variants.length,
      availability: "https://schema.org/InStock",
      url: new URL(`/products/${product.handle}`, site.url).href,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <Container className="pb-20 pt-5 lg:pb-28 lg:pt-8">
        <nav aria-label="Breadcrumb" className="text-[0.8125rem] text-muted">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="hover:text-ink">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-ink">
              {product.title}
            </li>
          </ol>
        </nav>

        <div className="mt-5 grid gap-10 lg:mt-8 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-6">
            <div className="lg:sticky lg:top-28">
              <Gallery images={product.images} />
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5 lg:col-start-8">
            <p className="eyebrow text-brand-700">Functional food</p>
            <h1 className="display-1 mt-5">{product.title}</h1>
            <p className="mt-4 max-w-[40ch] text-[1.0625rem] leading-relaxed text-muted">
              {product.subtitle}.
            </p>

            <div className="mt-8 border-t border-line pt-8">
              <PurchasePanel product={product} />
            </div>

            <ul className="mt-8 divide-y divide-line border-y border-line text-[0.875rem] text-body">
              <li className="flex justify-between gap-6 py-3.5">
                <span className="text-muted">Dispatch</span>
                <span className="text-right">
                  Within {site.shipping.processing}
                </span>
              </li>
              <li className="flex justify-between gap-6 py-3.5">
                <span className="text-muted">Delivery</span>
                <span className="text-right">
                  Malaysia, Singapore and Brunei
                </span>
              </li>
              <li className="flex justify-between gap-6 py-3.5">
                <span className="text-muted">Returns</span>
                <span className="text-right">
                  Within {site.returns.windowDays} days, unopened
                </span>
              </li>
            </ul>

            <Accordion className="mt-10 border-t-0">
              <AccordionItem title="About Nutrika" group="pdp" defaultOpen>
                {product.description.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </AccordionItem>
              <AccordionItem title="How to take it" group="pdp">
                <p>
                  Take one sachet a day. Tear the sachet open, pour the powder
                  directly into your mouth and let it dissolve.
                </p>
                <p>Always follow the directions printed on the pack.</p>
              </AccordionItem>
              <AccordionItem title="In the box" group="pdp">
                <p>
                  {product.sachetsPerBox} single-serve sachets of{" "}
                  {product.sachetWeight} each.
                </p>
                <p>Flavour: {product.flavour.toLowerCase()}.</p>
                <p>{product.allergens}</p>
              </AccordionItem>
              <AccordionItem title="Shipping and returns" group="pdp">
                <p>
                  Orders are processed within {site.shipping.processing} and
                  sent with {site.shipping.carriers.join(" or ")}. A tracking
                  number is emailed once your order ships.
                </p>
                <p>
                  Refund requests are accepted within{" "}
                  {site.returns.windowDays} days of purchase for unopened
                  products in their original packaging.{" "}
                  <Link href="/shipping-returns" className="link text-ink">
                    Read the full policy
                  </Link>
                  .
                </p>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </Container>

      <section className="border-t border-line py-20 lg:py-28" id="formula">
        <Container>
          <div className="max-w-[44rem]">
            <p className="eyebrow text-brand-700">The formula</p>
            <h2 className="display-2 mt-5">Inside every sachet.</h2>
            <p className="mt-5 text-[1.0625rem] leading-relaxed text-muted">
              Eighteen ingredients in three families: functional actives, fruit
              and berry, and plants and botanicals.
            </p>
          </div>
          <div className="mt-14 lg:mt-20">
            <IngredientList />
          </div>
        </Container>
      </section>

      <div className="border-t border-line">
        <FocusAreas />
      </div>
      <FaqTeaser group="faq-pdp" />
    </>
  );
}

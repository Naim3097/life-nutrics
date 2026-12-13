import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Shipping and returns",
  description:
    "How Nutrika orders are processed and delivered across Malaysia, Singapore and Brunei, and how refunds work.",
  alternates: { canonical: "/shipping-returns" },
};

// Summarised from the shipping and refund policies published by Life Nutrics.
const sections = [
  {
    title: "Processing",
    body: [
      `Orders are processed within ${site.shipping.processing} of receipt. Orders are not processed or shipped at weekends or on public holidays.`,
      "During busy periods shipments may be delayed by a few days. If your order is significantly delayed we will contact you by email or phone.",
    ],
  },
  {
    title: "Delivery",
    body: [
      `We ship to addresses within ${site.shipping.regions.join(", ").replace(/, ([^,]*)$/, " and $1")}. Our carriers are ${site.shipping.carriers.join(" and ")}.`,
      "Shipping charges are calculated and shown at checkout before you pay.",
    ],
  },
  {
    title: "Tracking",
    body: [
      "You will receive a shipment confirmation email with your tracking number once your order has shipped. The tracking number becomes active within 24 hours.",
    ],
  },
  {
    title: "Customs and duties",
    body: [
      "For deliveries outside Malaysia, any customs fees, tariffs or taxes charged during or after shipping are the responsibility of the customer.",
    ],
  },
  {
    title: "Damaged or missing parcels",
    body: [
      "If your order arrives damaged, keep all packaging and the damaged goods and file a claim with the carrier.",
      `If the carrier reports your order as delivered but you have not received it, tell us as soon as possible at ${site.contact.email}. We will open a claim with the carrier. Please allow up to 14 days for the investigation.`,
    ],
  },
  {
    title: "Address errors",
    body: [
      "We try to validate every shipping address. If an address cannot be validated we will contact you for a correction. If it cannot be corrected, the order is cancelled and refunded.",
    ],
  },
  {
    title: "Refunds",
    body: [
      `Refund requests must be made within ${site.returns.windowDays} days of the purchase date, for products bought directly from ${site.legalName}.`,
      "Products must be unopened, in their original condition and with all original packaging. Damaged or used products may not be eligible.",
      `To begin, email ${site.contact.email} with your order number and the reason for your request. Our team will reply with return instructions.`,
      "Return shipping is at the customer's cost unless the product is defective or the return results from our error. We recommend a trackable service.",
      "Once the returned product is received and inspected we will confirm approval or rejection. Approved refunds are processed within 7 days.",
    ],
  },
];

export default function ShippingReturnsPage() {
  return (
    <>
      <PageHeader eyebrow="Support" title="Shipping and returns.">
        <p>
          The essentials of how orders reach you, and what to do if something
          is not right.
        </p>
      </PageHeader>

      <Container className="py-16 lg:py-24">
        <dl className="border-t border-ink">
          {sections.map((section) => (
            <div
              key={section.title}
              className="grid gap-4 border-b border-line py-9 lg:grid-cols-12 lg:gap-10"
            >
              <dt className="display-3 lg:col-span-4">{section.title}</dt>
              <dd className="max-w-[62ch] space-y-4 text-[1rem] leading-relaxed text-body lg:col-span-7 lg:col-start-6">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </>
  );
}

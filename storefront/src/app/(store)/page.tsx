import type { Metadata } from "next";
import { SupplyCards } from "@/components/product/supply-cards";
import {
  AboutTeaser,
  Facts,
  FaqTeaser,
  FocusAreas,
  FormulaIndex,
  Hero,
  Ritual,
} from "@/components/sections/home";
import { featuredProduct } from "@/lib/catalog";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.legalName,
  url: site.url,
  email: site.contact.email,
  telephone: site.contact.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.contact.address[0]}, ${site.contact.address[1]}`,
    addressLocality: "Petaling Jaya",
    addressRegion: "Selangor",
    postalCode: "47810",
    addressCountry: "MY",
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <Facts />
      <FocusAreas />
      <FormulaIndex />
      <Ritual />
      <SupplyCards product={featuredProduct} />
      <AboutTeaser />
      <FaqTeaser />
    </>
  );
}

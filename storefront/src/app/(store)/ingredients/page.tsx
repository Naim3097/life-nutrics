import type { Metadata } from "next";
import { IngredientList } from "@/components/product/ingredient-list";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "The formula: 18 ingredients",
  description:
    "The 18 ingredients in Nutrika, from MangoSelect and marine collagen to blackcurrant, sakura, moringa and tiger milk mushroom.",
  alternates: { canonical: "/ingredients" },
};

export default function IngredientsPage() {
  return (
    <>
      <PageHeader eyebrow="The formula" title="Eighteen ingredients, one sachet.">
        <p>
          Nutrika is formulated with 18 selected ingredients and made using
          food technologies from France and Japan. This is what each one is and
          why it is there.
        </p>
      </PageHeader>

      <Container className="py-16 lg:py-24">
        <IngredientList />
      </Container>

      <section className="bg-brand-950 py-20 text-white lg:py-24">
        <Container className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <h2 className="display-2 text-white">All of it in 3 grams.</h2>
            <p className="mt-4 max-w-[46ch] text-[1.0625rem] leading-relaxed text-white/70">
              One sachet a day, 14 sachets to a box.
            </p>
          </div>
          <ButtonLink href="/products/nutrika" variant="inverse" size="lg">
            Shop Nutrika
          </ButtonLink>
        </Container>
      </section>

      <Container className="py-10">
        <p className="max-w-[88ch] text-[0.8125rem] leading-relaxed text-muted">
          Ingredient descriptions are provided for general information. Nutrika
          is a functional food and is not intended to diagnose, treat, cure or
          prevent any disease.
        </p>
      </Container>
    </>
  );
}

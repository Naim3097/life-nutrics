import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Life Nutrics",
  description:
    "Life Nutrics is a Kuala Lumpur wellness company, operating since May 2024, and the maker of Nutrika functional food.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    title: "Our principle",
    body: "Everyone deserves an enhanced quality of life. It is the foundation the company was built on.",
  },
  {
    title: "Our mission",
    body: "To use current food technologies to craft high-quality wellness products that enrich lives and make wellbeing easier to keep up.",
  },
  {
    title: "Our vision",
    body: "To reach people across the globe with products that raise awareness of health, so that wellbeing becomes a tangible, everyday achievement.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="The maker" title="Life Nutrics.">
        <p>
          A wellness company established in Kuala Lumpur, Malaysia, and the
          maker of Nutrika.
        </p>
      </PageHeader>

      <Container className="grid gap-12 py-16 lg:grid-cols-12 lg:gap-10 lg:py-24">
        <div className="lg:col-span-5">
          <div className="relative aspect-square overflow-hidden bg-brand-950">
            <Image
              src="/images/nutrika-podium.jpg"
              alt="Two boxes of Nutrika beneath the Life Nutrics logo"
              fill
              sizes="(min-width: 1312px) 492px, (min-width: 1024px) 38vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <h2 className="display-2">A brief introduction.</h2>
          <div className="mt-7 max-w-[56ch] space-y-5 text-[1.0625rem] leading-relaxed text-muted">
            <p>
              Life Nutrics commenced operations in May 2024. The company
              focuses on the production of premium wellness products and on
              making them widely accessible.
            </p>
            <p>
              Nutrika is its functional food: 18 selected ingredients, made
              using food technologies from France and Japan, in a format small
              enough to carry anywhere.
            </p>
            <p>
              The company welcomes people from all backgrounds and intends to
              extend its reach well beyond Malaysia.
            </p>
          </div>
        </div>
      </Container>

      <section className="border-t border-line py-16 lg:py-24">
        <Container>
          <ul className="grid gap-x-10 md:grid-cols-3">
            {principles.map((item) => (
              <li key={item.title} className="border-t border-ink py-7">
                <h2 className="display-3">{item.title}</h2>
                <p className="mt-4 max-w-[40ch] text-[0.9375rem] leading-relaxed text-muted">
                  {item.body}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-surface py-16 lg:py-20">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="display-2">Visit or write to us.</h2>
          </div>
          <div className="grid gap-8 text-[0.9375rem] leading-relaxed sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            <address className="not-italic text-body">
              <p className="eyebrow mb-4 text-muted">Office</p>
              {site.contact.address.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </address>
            <div>
              <p className="eyebrow mb-4 text-muted">Contact</p>
              <p>
                <a href={site.contact.phoneHref} className="link text-ink">
                  {site.contact.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="link text-ink"
                >
                  {site.contact.email}
                </a>
              </p>
              <ButtonLink href="/contact" variant="outline" className="mt-7">
                Contact details
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

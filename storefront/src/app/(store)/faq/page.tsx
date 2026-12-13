import type { Metadata } from "next";
import { Accordion, AccordionItem } from "@/components/ui/accordion";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { faqGroups } from "@/lib/faq";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Frequently asked questions",
  description:
    "Answers about Nutrika: what it is, how to take it, delivery to Malaysia, Singapore and Brunei, and returns.",
  alternates: { canonical: "/faq" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqGroups.flatMap((group) =>
    group.items.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer.join(" ") },
    })),
  ),
};

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <PageHeader eyebrow="Support" title="Questions, answered.">
        <p>
          Cannot find what you need? Write to{" "}
          <a href={`mailto:${site.contact.email}`} className="link text-ink">
            {site.contact.email}
          </a>
          .
        </p>
      </PageHeader>

      <Container className="space-y-16 py-16 lg:space-y-20 lg:py-24">
        {faqGroups.map((group) => (
          <section key={group.title} className="grid gap-6 lg:grid-cols-12 lg:gap-10">
            <h2 className="display-3 lg:col-span-4">{group.title}</h2>
            <div className="lg:col-span-7 lg:col-start-6">
              <Accordion className="border-ink">
                {group.items.map((faq) => (
                  <AccordionItem key={faq.question} title={faq.question}>
                    {faq.answer.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </section>
        ))}
      </Container>
    </>
  );
}

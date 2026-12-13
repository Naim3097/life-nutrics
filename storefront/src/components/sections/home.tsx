import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { Accordion, AccordionItem } from "@/components/ui/accordion";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { featuredProduct, variantFacts } from "@/lib/catalog";
import { featuredFaqs } from "@/lib/faq";
import { formatMoney } from "@/lib/format";
import { focusAreas, ingredients } from "@/lib/ingredients";
import { site } from "@/lib/site";

const product = featuredProduct;
const lowestPerBox = Math.min(
  ...product.variants.map((v) => variantFacts(product, v).perBox),
);

export function Hero() {
  return (
    <section className="border-b border-line">
      <Container className="grid items-center gap-9 pb-14 pt-5 sm:pt-8 lg:grid-cols-12 lg:gap-10 lg:py-20">
        <div className="lg:order-2 lg:col-span-5 xl:col-span-6">
          <div className="relative aspect-[6/5] overflow-hidden bg-brand-950">
            <Image
              src="/images/nutrika-hero.jpg"
              alt="Two boxes of Nutrika functional food on a violet display stand"
              fill
              preload
              fetchPriority="high"
              quality={85}
              sizes="(min-width: 1312px) 596px, (min-width: 1024px) 46vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="lg:order-1 lg:col-span-7 xl:col-span-6 xl:pr-6">
          <p className="eyebrow text-brand-700">
            Functional food by {site.maker}
          </p>
          <h1 className="display-1 mt-6">
            Age gracefully,
            <br />
            one sachet a day.
          </h1>
          <p className="mt-6 max-w-[44ch] text-[1.0625rem] leading-relaxed text-muted lg:text-[1.125rem]">
            Nutrika brings 18 selected ingredients together in a single 3 g
            sachet, including marine collagen, blackcurrant, sakura and
            moringa. Made with food technologies from France and Japan.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
            <ButtonLink href={`/products/${product.handle}`} size="lg">
              Shop Nutrika
            </ButtonLink>
            <Link
              href="/ingredients"
              className="group inline-flex items-center gap-2.5 text-[0.9375rem] text-ink"
            >
              <span className="link">Explore the formula</span>
              <ArrowRightIcon
                width={16}
                height={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
          <p className="mt-8 text-[0.875rem] text-muted">
            From {formatMoney(lowestPerBox, { trimZeros: true })} per box
            <span className="mx-2.5 text-line" aria-hidden="true">
              |
            </span>
            14 sachets in every box
          </p>
        </div>
      </Container>
    </section>
  );
}

const facts = [
  { value: "18", label: "selected ingredients" },
  { value: "3 g", label: "in each sachet" },
  { value: "14", label: "sachets in a box" },
  { value: "1", label: "sachet a day" },
];

// Hairline dividers for a 2x2 grid on small screens and one row on large.
const factCell = [
  "",
  "border-l border-line pl-6 lg:pl-10",
  "border-t border-line lg:border-l lg:border-t-0 lg:pl-10",
  "border-l border-t border-line pl-6 lg:border-t-0 lg:pl-10",
];

export function Facts() {
  return (
    <section aria-label="Nutrika at a glance" className="border-b border-line">
      <Container>
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {facts.map((fact, i) => (
            <div
              key={fact.label}
              className={`flex flex-col-reverse gap-2 py-8 lg:py-10 ${factCell[i]}`}
            >
              <dt className="text-[0.875rem] text-muted">{fact.label}</dt>
              <dd className="font-display text-[2.75rem] font-light leading-none tracking-tight text-ink lg:text-[3.5rem]">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

export function FocusAreas() {
  return (
    <section className="py-20 lg:py-28">
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="eyebrow text-brand-700">Why Nutrika</p>
            <h2 className="display-2 mt-5">
              Built around four everyday priorities.
            </h2>
          </div>
          <p className="max-w-[52ch] text-[1.0625rem] leading-relaxed text-muted lg:col-span-6 lg:col-start-7 lg:pt-9">
            Rather than leaning on a single ingredient, Nutrika layers fruit,
            botanicals and functional actives in one small sachet, so the
            routine stays simple.
          </p>
        </div>

        <ol className="mt-14 grid gap-x-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {focusAreas.map((area, i) => (
            <li key={area.title} className="border-t border-ink py-7">
              <p className="text-[0.8125rem] tabular-nums text-muted">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="display-3 mt-8">{area.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
                {area.body}
              </p>
              <p className="mt-5 text-[0.8125rem] leading-relaxed text-brand-700">
                {area.ingredients.join(" / ")}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

export function FormulaIndex() {
  return (
    <section className="bg-brand-950 py-20 text-white lg:py-28">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <p className="eyebrow text-brand-300">The formula</p>
            <h2 className="display-2 mt-5 text-white">
              Eighteen ingredients, each there for a reason.
            </h2>
            <p className="mt-6 max-w-[42ch] text-[1.0625rem] leading-relaxed text-white/70">
              MangoSelect from France and Cerepron-F from Japan sit alongside
              marine collagen, vitamin C and a broad cast of fruit and
              botanicals.
            </p>
            <ButtonLink
              href="/ingredients"
              variant="outline-inverse"
              className="mt-9"
            >
              See the full formula
            </ButtonLink>
          </div>
        </div>

        <ol className="grid border-t border-white/15 sm:grid-cols-2 sm:gap-x-10 lg:col-span-6 lg:col-start-7">
          {ingredients.map((ingredient, i) => (
            <li
              key={ingredient.name}
              className="flex items-baseline gap-5 border-b border-white/15 py-4"
            >
              <span className="w-6 shrink-0 text-[0.75rem] tabular-nums text-brand-300">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0">
                <span className="block text-[1rem] text-white">
                  {ingredient.name}
                </span>
                <span className="block text-[0.8125rem] text-white/55">
                  {ingredient.detail}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

const steps = [
  {
    title: "Tear",
    body: "Open one 3 g sachet. There is nothing to measure.",
  },
  {
    title: "Pour",
    body: "Tip the powder straight into your mouth and let it dissolve. Blackcurrant and peach lead the taste.",
  },
  {
    title: "Repeat",
    body: "Take one sachet each day. A box carries you through 14 days.",
  },
];

export function Ritual() {
  return (
    <section className="py-20 lg:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="relative aspect-square overflow-hidden bg-surface">
            <Image
              src="/images/nutrika-lifestyle.jpg"
              alt="A box of Nutrika beside a single 3 g sachet on a wooden table"
              fill
              sizes="(min-width: 1312px) 492px, (min-width: 1024px) 38vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <p className="eyebrow text-brand-700">The routine</p>
          <h2 className="display-2 mt-5">A small habit, kept daily.</h2>
          <ol className="mt-10 border-t border-line">
            {steps.map((step, i) => (
              <li
                key={step.title}
                className="grid grid-cols-[3rem_1fr] gap-x-4 border-b border-line py-6 sm:grid-cols-[4rem_9rem_1fr]"
              >
                <span className="pt-1 text-[0.8125rem] tabular-nums text-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="display-3">{step.title}</h3>
                <p className="col-start-2 mt-2 text-[0.9375rem] leading-relaxed text-muted sm:col-start-3 sm:mt-1">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-[0.8125rem] text-muted">
            Always follow the directions printed on the pack.
          </p>
        </div>
      </Container>
    </section>
  );
}

export function AboutTeaser() {
  return (
    <section className="border-t border-line py-20 lg:py-28">
      <Container className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <p className="eyebrow text-brand-700">The maker</p>
          <h2 className="display-2 mt-5">Made by Life Nutrics, Kuala Lumpur.</h2>
        </div>
        <div className="max-w-[54ch] space-y-5 text-[1.0625rem] leading-relaxed text-muted lg:col-span-6 lg:col-start-7 lg:pt-9">
          <p>
            Life Nutrics began operating in Kuala Lumpur in May 2024, guided by
            one principle: everyone deserves an enhanced quality of life.
          </p>
          <p>
            Nutrika is its functional food, formulated with 18 selected
            ingredients and food technologies from France and Japan.
          </p>
          <Link
            href="/about"
            className="group inline-flex items-center gap-2.5 pt-2 text-[0.9375rem] text-ink"
          >
            <span className="link">About the company</span>
            <ArrowRightIcon
              width={16}
              height={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </Container>
    </section>
  );
}

export function FaqTeaser({ group = "faq-home" }: { group?: string }) {
  return (
    <section className="border-t border-line py-20 lg:py-28">
      <Container className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow text-brand-700">Questions</p>
          <h2 className="display-2 mt-5">Good to know.</h2>
          <Link
            href="/faq"
            className="group mt-8 hidden items-center gap-2.5 text-[0.9375rem] text-ink lg:inline-flex"
          >
            <span className="link">All questions</span>
            <ArrowRightIcon
              width={16}
              height={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <Accordion>
            {featuredFaqs.map((faq) => (
              <AccordionItem key={faq.question} title={faq.question} group={group}>
                {faq.answer.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </AccordionItem>
            ))}
          </Accordion>
          <Link href="/faq" className="link mt-8 inline-block text-[0.9375rem] text-ink lg:hidden">
            All questions
          </Link>
        </div>
      </Container>
    </section>
  );
}

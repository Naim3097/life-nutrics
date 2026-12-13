import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${site.legalName} about Nutrika orders, delivery and returns.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const channels = [
    {
      label: "Email",
      value: site.contact.email,
      href: `mailto:${site.contact.email}`,
      note: "For orders, returns and general enquiries.",
    },
    {
      label: "Phone",
      value: site.contact.phone,
      href: site.contact.phoneHref,
      note: "Our office line in Petaling Jaya.",
    },
    {
      label: "WhatsApp",
      value: "Message us",
      href: site.contact.whatsappHref,
      note: "Opens a chat with our team.",
    },
  ];

  return (
    <>
      <PageHeader eyebrow="Support" title="Get in touch.">
        <p>
          Include your order number if you are writing about an existing order
          and we will be able to help faster.
        </p>
      </PageHeader>

      <Container className="grid gap-14 py-16 lg:grid-cols-12 lg:gap-10 lg:py-24">
        <ul className="border-t border-ink lg:col-span-7">
          {channels.map((channel) => (
            <li
              key={channel.label}
              className="grid gap-2 border-b border-line py-7 sm:grid-cols-[9rem_1fr]"
            >
              <p className="eyebrow pt-2 text-muted">{channel.label}</p>
              <div>
                <a
                  href={channel.href}
                  className="font-display text-[1.5rem] font-light text-ink transition-colors hover:text-brand-700"
                >
                  {channel.value}
                </a>
                <p className="mt-1 text-[0.875rem] text-muted">{channel.note}</p>
              </div>
            </li>
          ))}
        </ul>

        <address className="not-italic lg:col-span-4 lg:col-start-9">
          <p className="eyebrow text-muted">Office</p>
          <p className="mt-5 font-display text-[1.25rem] text-ink">
            {site.legalName}
          </p>
          <div className="mt-3 text-[0.9375rem] leading-relaxed text-body">
            {site.contact.address.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </address>
      </Container>
    </>
  );
}

/**
 * Store-wide settings. Company details are taken from lifenutrics.com and its
 * published shipping and refund policies. Anything marked PLACEHOLDER must be
 * confirmed before launch.
 */
export const site = {
  name: "Nutrika",
  maker: "Life Nutrics",
  legalName: "Life Nutrics Sdn Bhd",
  tagline: "Age gracefully, one sachet a day.",
  description:
    "Nutrika is a functional food by Life Nutrics. Eighteen selected ingredients, including marine collagen, blackcurrant, sakura and moringa, in one 3 g daily sachet.",
  // Set NEXT_PUBLIC_SITE_URL in production so canonical and share URLs are correct.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en_MY",
  currency: "MYR",
  copyrightYear: 2026,

  contact: {
    email: "information@lifenutrics.com",
    phone: "+603 6150 3813",
    phoneHref: "tel:+60361503813",
    whatsappHref: "https://wa.me/60361503813",
    address: [
      "No. 22-G & 22-1, Jalan PJU 5/21",
      "The Strand, Kota Damansara",
      "47810 Petaling Jaya, Selangor",
      "Malaysia",
    ],
  },

  shipping: {
    regions: ["Malaysia", "Singapore", "Brunei"],
    carriers: ["Pos Laju", "Ninja Van"],
    processing: "2 to 3 business days",
  },

  returns: {
    windowDays: 7,
  },
} as const;

export const mainNav = [
  { label: "Shop", href: "/products/nutrika" },
  { label: "Formula", href: "/ingredients" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
] as const;

export const footerNav = [
  {
    title: "Shop",
    links: [
      { label: "Nutrika", href: "/products/nutrika" },
      { label: "The formula", href: "/ingredients" },
      { label: "Cart", href: "/cart" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Life Nutrics", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "FAQ", href: "/faq" },
      { label: "Shipping and returns", href: "/shipping-returns" },
    ],
  },
] as const;

import { site } from "./site";

export type Faq = { question: string; answer: string[] };
export type FaqGroup = { title: string; items: Faq[] };

export const faqGroups: FaqGroup[] = [
  {
    title: "The product",
    items: [
      {
        question: "What is Nutrika?",
        answer: [
          "Nutrika is a functional food made by Life Nutrics. It is a fine blackcurrant and peach flavoured powder that combines 18 selected ingredients, including marine collagen, sakura and moringa, and is made using food technologies from France and Japan.",
        ],
      },
      {
        question: "What is in a box?",
        answer: [
          "Each box contains 14 single-serve sachets of 3 g. At one sachet a day, a box lasts 14 days.",
        ],
      },
      {
        question: "Is Nutrika a medicine?",
        answer: [
          "No. Nutrika is a functional food. It is not intended to diagnose, treat, cure or prevent any disease, and it does not replace medication or the advice of a healthcare professional.",
        ],
      },
      {
        question: "Does it contain allergens?",
        answer: [
          "Nutrika contains collagen from fish. Please read the full ingredient list on the pack if you have any food allergy or dietary restriction.",
        ],
      },
    ],
  },
  {
    title: "Using Nutrika",
    items: [
      {
        question: "How do I take it?",
        answer: [
          "Take one sachet a day. Tear the sachet open, pour the powder directly into your mouth and let it dissolve. Always follow the directions printed on the pack.",
        ],
      },
      {
        question: "What does it taste like?",
        answer: ["Blackcurrant and peach, lightly sweet."],
      },
      {
        question: "Who should check with a doctor first?",
        answer: [
          "If you are pregnant, nursing, taking medication or managing a medical condition, speak to a healthcare professional before adding Nutrika to your routine.",
        ],
      },
    ],
  },
  {
    title: "Orders and delivery",
    items: [
      {
        question: "Where do you deliver?",
        answer: [
          `We deliver to addresses in ${site.shipping.regions.join(", ").replace(/, ([^,]*)$/, " and $1")}. Orders are sent with ${site.shipping.carriers.join(" or ")}.`,
        ],
      },
      {
        question: "How long does dispatch take?",
        answer: [
          `Orders are processed within ${site.shipping.processing}. Orders are not processed at weekends or on public holidays, and busy periods can add a few days.`,
          "You will receive a shipment confirmation email with a tracking number once your order leaves us. Tracking becomes active within 24 hours.",
        ],
      },
      {
        question: "Can I return an order?",
        answer: [
          `Refund requests are accepted within ${site.returns.windowDays} days of purchase for products that are unopened and in their original packaging. Email ${site.contact.email} with your order number to begin.`,
          "Return shipping is at the customer's cost unless the product is defective or we made an error.",
        ],
      },
    ],
  },
];

/** A short selection for the home and product pages. */
export const featuredFaqs: Faq[] = [
  faqGroups[0].items[0],
  faqGroups[1].items[0],
  faqGroups[0].items[1],
  faqGroups[2].items[0],
  faqGroups[2].items[2],
];

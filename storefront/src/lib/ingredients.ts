/**
 * The 18 ingredients listed by Life Nutrics for Nutrika.
 *
 * Descriptions say what each ingredient is and why it is commonly included in
 * functional foods. They deliberately avoid disease or treatment claims.
 * Origins for MangoSelect and Cerepron-F are as stated in brand material.
 */

export type IngredientGroup = "Functional actives" | "Fruit and berry" | "Plants and botanicals";

export type Ingredient = {
  name: string;
  detail: string;
  group: IngredientGroup;
  origin?: string;
  description: string;
};

export const ingredientGroups: IngredientGroup[] = [
  "Functional actives",
  "Fruit and berry",
  "Plants and botanicals",
];

export const ingredients: Ingredient[] = [
  {
    name: "MangoSelect",
    detail: "Mangosteen extract",
    group: "Functional actives",
    origin: "France",
    description:
      "A standardised extract of mangosteen, included in the formula with joint comfort and mobility in mind.",
  },
  {
    name: "Cerepron-F",
    detail: "Yeast-derived ingredient",
    group: "Functional actives",
    origin: "Japan",
    description:
      "A yeast-derived ingredient developed in Japan that contributes to the antioxidant side of the blend.",
  },
  {
    name: "Marine collagen",
    detail: "Fish collagen",
    group: "Functional actives",
    description:
      "Collagen is the main structural protein of skin and connective tissue. Nutrika uses collagen from fish.",
  },
  {
    name: "Vitamin C",
    detail: "Ascorbic acid",
    group: "Functional actives",
    description:
      "Contributes to normal collagen formation and to the normal function of the immune system, and helps protect cells from oxidative stress.",
  },
  {
    name: "L-Arabinose",
    detail: "From corn",
    group: "Functional actives",
    description:
      "A naturally occurring plant sugar, studied for its role in how the body handles dietary sucrose.",
  },
  {
    name: "Algae",
    detail: "Source of astaxanthin",
    group: "Functional actives",
    description:
      "Microalgae are the natural source of astaxanthin, a red carotenoid valued for its antioxidant activity.",
  },
  {
    name: "Alfalfa",
    detail: "Source of HMB",
    group: "Functional actives",
    description:
      "A nutrient-dense legume and a natural source of HMB, a compound associated with muscle maintenance.",
  },
  {
    name: "Blackcurrant",
    detail: "Fruit powder",
    group: "Fruit and berry",
    description:
      "Deep-coloured berries naturally rich in vitamin C and anthocyanins. Blackcurrant also leads the flavour.",
  },
  {
    name: "Peach",
    detail: "Fruit powder",
    group: "Fruit and berry",
    description:
      "Rounds out the taste with a soft sweetness and brings its own vitamins and plant compounds.",
  },
  {
    name: "Mixed berries",
    detail: "Berry blend",
    group: "Fruit and berry",
    description:
      "A blend of berries that adds a broad range of polyphenols to the formula.",
  },
  {
    name: "Mulberry",
    detail: "Fruit",
    group: "Fruit and berry",
    description:
      "A traditional fruit in Asian diets, containing vitamins and naturally occurring antioxidants.",
  },
  {
    name: "Grape seed",
    detail: "Extract",
    group: "Fruit and berry",
    description:
      "A concentrated source of proanthocyanidins, a well-studied family of plant polyphenols.",
  },
  {
    name: "Corn",
    detail: "Source of erythritol",
    group: "Plants and botanicals",
    description:
      "Provides fibre and erythritol, which lends sweetness without relying on ordinary sugar.",
  },
  {
    name: "Sakura",
    detail: "Cherry blossom",
    group: "Plants and botanicals",
    description:
      "Cherry blossom is a long-standing ingredient in Japanese beauty foods, included here with skin in mind.",
  },
  {
    name: "Moringa",
    detail: "Leaf",
    group: "Plants and botanicals",
    description:
      "The leaves of the moringa tree are notably nutrient-dense, carrying vitamins, minerals and plant compounds.",
  },
  {
    name: "Bitter melon",
    detail: "Fruit",
    group: "Plants and botanicals",
    description:
      "A familiar vegetable across Southeast Asia, traditionally eaten as part of a balanced diet.",
  },
  {
    name: "Tiger milk mushroom",
    detail: "Lignosus rhinocerus",
    group: "Plants and botanicals",
    description:
      "A mushroom native to Malaysia with a long history of traditional use for general wellbeing.",
  },
  {
    name: "Clove",
    detail: "Spice",
    group: "Plants and botanicals",
    description:
      "An aromatic spice that contains eugenol and other naturally occurring antioxidant compounds.",
  },
];

/** What the formula is built around. Wording is kept to supportive, non-medical language. */
export const focusAreas = [
  {
    title: "Skin",
    body: "Marine collagen and vitamin C, which contributes to normal collagen formation, alongside sakura.",
    ingredients: ["Marine collagen", "Vitamin C", "Sakura"],
  },
  {
    title: "Joints and mobility",
    body: "MangoSelect mangosteen extract is included for those who want to stay active as the years go by.",
    ingredients: ["MangoSelect", "Alfalfa"],
  },
  {
    title: "Antioxidant support",
    body: "Berries, grape seed and astaxanthin from algae supply a wide spread of polyphenols and carotenoids.",
    ingredients: ["Blackcurrant", "Grape seed", "Algae"],
  },
  {
    title: "Everyday immunity",
    body: "Vitamin C contributes to the normal function of the immune system. Tiger milk mushroom adds a local touch.",
    ingredients: ["Vitamin C", "Tiger milk mushroom"],
  },
] as const;

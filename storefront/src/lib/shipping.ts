/**
 * Delivery zones. Regions and carriers follow the published shipping policy
 * (Malaysia, Singapore and Brunei via Pos Laju and Ninja Van).
 *
 * RATES ARE PLACEHOLDERS. The policy only says shipping is calculated at
 * checkout, so set real figures here before launch.
 */

export type Country = "MY" | "SG" | "BN";

export const countries: { code: Country; name: string }[] = [
  { code: "MY", name: "Malaysia" },
  { code: "SG", name: "Singapore" },
  { code: "BN", name: "Brunei" },
];

export const malaysianStates = [
  "Johor",
  "Kedah",
  "Kelantan",
  "Kuala Lumpur",
  "Labuan",
  "Melaka",
  "Negeri Sembilan",
  "Pahang",
  "Penang",
  "Perak",
  "Perlis",
  "Putrajaya",
  "Sabah",
  "Sarawak",
  "Selangor",
  "Terengganu",
] as const;

const eastMalaysia = new Set(["Sabah", "Sarawak", "Labuan"]);

export type ShippingRate = {
  id: string;
  label: string;
  carrier: string;
  /** Price in sen. */
  price: number;
};

export function shippingRateFor(country: Country, state?: string): ShippingRate {
  if (country === "SG") {
    return { id: "sg", label: "Singapore", carrier: "Ninja Van", price: 2500 };
  }
  if (country === "BN") {
    return { id: "bn", label: "Brunei", carrier: "Pos Laju", price: 3000 };
  }
  if (state && eastMalaysia.has(state)) {
    return {
      id: "my-east",
      label: "Sabah, Sarawak and Labuan",
      carrier: "Pos Laju",
      price: 1500,
    };
  }
  return {
    id: "my-west",
    label: "Peninsular Malaysia",
    carrier: "Pos Laju or Ninja Van",
    price: 800,
  };
}

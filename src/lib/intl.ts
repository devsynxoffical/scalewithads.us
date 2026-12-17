import { INTL_LOCATIONS } from "@/lib/locations";

/** Country and city pages outside the US, plus the US hub. The US stays the primary market. */
export const INTL_LINKS: [string, string][] = [
  ...INTL_LOCATIONS.map((l): [string, string] => [l.label, l.href]),
  ["United States", "/law-firm-marketing"],
];

export const INTL_SIBLINGS = { title: "Law firm marketing in other countries", links: INTL_LINKS };

/** Pricing points for country pages: same model as the US, no per-lead fees. */
export const INTL_PRICING = [
  "No per-lead price: your firm pays Meta directly for ad spend in its own ad account, billed in the currency your firm sets.",
  "Plus our management fee, scoped on the strategy call based on your practice areas, regions and budget.",
  "Leads are never shared or resold, and your firm owns the ads, pages and lead data.",
  "We report cost per lead and cost per signed client, so you can compare us with any other source.",
];

/** Our published results are all from US campaigns; country pages say so. */
export const INTL_PROOF_TITLE = "Published results (US campaigns)";

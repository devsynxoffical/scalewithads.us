/** Every law firm marketing location page, grouped for hubs, cross-links and the sitemap. */
export type Loc = { label: string; href: string; note: string };
export type LocGroup = { region: string; hub?: Loc; places: Loc[] };

const B = "/law-firm-marketing";

/** United States: the primary market. */
export const US_GROUPS: LocGroup[] = [
  {
    region: "Texas",
    hub: { label: "Texas", href: `${B}/texas`, note: "Texas Disciplinary Rules, ad filing and statewide crash data" },
    places: [
      { label: "Houston", href: `${B}/houston-tx`, note: "Harris County crash and attorney data" },
      { label: "Dallas", href: `${B}/dallas-tx`, note: "Dallas County crash and attorney data" },
      { label: "San Antonio", href: `${B}/san-antonio-tx`, note: "Bexar County crash and attorney data" },
      { label: "Austin", href: `${B}/austin-tx`, note: "Travis County crash and attorney data" },
      { label: "Fort Worth", href: `${B}/fort-worth-tx`, note: "Tarrant County crash and attorney data" },
    ],
  },
  {
    region: "California",
    hub: { label: "California", href: `${B}/california`, note: "California Rules 7.1 to 7.5 and statewide data" },
    places: [
      { label: "Los Angeles", href: `${B}/los-angeles-ca`, note: "California Rules 7.1 to 7.3 for LA firms" },
      { label: "San Diego", href: `${B}/san-diego-ca`, note: "San Diego County crash rankings" },
    ],
  },
  {
    region: "Florida",
    hub: { label: "Florida", href: `${B}/florida`, note: "Florida Bar advertising rules and statewide crash data" },
    places: [
      { label: "Miami", href: `${B}/miami-fl`, note: "Miami-Dade County data" },
      { label: "Orlando", href: `${B}/orlando-fl`, note: "Orange County crash data" },
      { label: "Tampa", href: `${B}/tampa-fl`, note: "Hillsborough County crash data" },
      { label: "Jacksonville", href: `${B}/jacksonville-fl`, note: "Duval County crash data" },
      { label: "Fort Lauderdale", href: `${B}/fort-lauderdale-fl`, note: "Broward County crash data" },
    ],
  },
  {
    region: "Illinois",
    places: [{ label: "Chicago", href: `${B}/chicago-il`, note: "Illinois Rules 7.1 to 7.3 and Cook County data" }],
  },
  {
    region: "Pennsylvania",
    places: [
      { label: "Philadelphia", href: `${B}/philadelphia-pa`, note: "Pennsylvania rules and Philadelphia County data" },
      { label: "Pittsburgh", href: `${B}/pittsburgh-pa`, note: "Pennsylvania Rule 7.2 and Allegheny attorney data" },
    ],
  },
];

/** Outside the US, by country. */
export const INTL_GROUPS: LocGroup[] = [
  {
    region: "United Kingdom",
    hub: { label: "United Kingdom", href: `${B}/uk`, note: "SRA publicity rules and the referral fee ban" },
    places: [
      { label: "London", href: `${B}/uk/london`, note: "London road casualty data" },
      { label: "Manchester", href: `${B}/uk/manchester`, note: "Greater Manchester road casualty data" },
    ],
  },
  {
    region: "Australia",
    hub: { label: "Australia", href: `${B}/australia`, note: "Uniform Law and state personal injury limits" },
    places: [
      { label: "Sydney", href: `${B}/australia/sydney`, note: "NSW solicitor numbers and specialist rules" },
    ],
  },
  {
    region: "Canada",
    hub: { label: "Canada", href: `${B}/canada`, note: "Law society marketing rules" },
    places: [
      { label: "Toronto", href: `${B}/canada/toronto`, note: "Law Society of Ontario marketing and fee rules" },
      { label: "Vancouver", href: `${B}/canada/vancouver`, note: "BC contingency fee caps and marketing rules" },
    ],
  },
  { region: "Germany", hub: { label: "Germany", href: `${B}/germany`, note: "BRAO and BORA advertising rules" }, places: [] },
  { region: "UAE", hub: { label: "UAE", href: `${B}/uae`, note: "General page for Dubai and the UAE" }, places: [] },
];

const flat = (groups: LocGroup[]) => groups.flatMap((g) => [...(g.hub ? [g.hub] : []), ...g.places]);
export const US_LOCATIONS = flat(US_GROUPS);
export const INTL_LOCATIONS = flat(INTL_GROUPS);

/** [label, href] pairs for "other areas" link rows. */
export const US_LINKS: [string, string][] = US_LOCATIONS.map((l) => [l.label, l.href]);
export const countryLinks = (region: string): [string, string][] => {
  const g = INTL_GROUPS.find((x) => x.region === region);
  return g ? flat([g]).map((l) => [l.label, l.href]) : [];
};

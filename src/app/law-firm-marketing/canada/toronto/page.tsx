import type { Metadata } from "next";
import Link from "next/link";
import { CityPage, type CityPageConfig } from "@/components/leads/CityPage";
import { pageMeta } from "@/lib/seo";
import { INTL_LINKS, INTL_PRICING, INTL_PROOF_TITLE } from "@/lib/intl";
import { countryLinks } from "@/lib/locations";

const PATH = "/law-firm-marketing/canada/toronto";
const A = "font-bold text-purple-700 underline underline-offset-4";
const CH4 = "https://lso.ca/about-lso/legislation-and-rules/rules-of-professional-conduct/chapter-4";
const CH3 = "https://lso.ca/about-lso/legislation-and-rules/rules-of-professional-conduct/chapter-3";
const AR = "https://lso.ca/about-lso/governance/annual-report/annual-report-2025";
const FLSC = "https://flsc.ca/wp-content/uploads/2026/06/FederationStatisticsReport2025.pdf";
const TC = "https://tc.canada.ca/en/road-transportation/statistics-data/canadian-motor-vehicle-traffic-collision-statistics/2024/canadian-motor-vehicle-traffic-collision-statistics-2024";

export const metadata: Metadata = pageMeta({
  title: "Law Firm Marketing in Toronto: Meta Ads for Ontario Lawyers",
  description:
    "Law firm marketing for Toronto PI lawyers: Facebook and Instagram ads in your own account, planned around Law Society of Ontario marketing rules.",
  path: PATH,
});

const config: CityPageConfig = {
  path: PATH,
  place: "Toronto",
  placeType: "City",
  state: "Ontario",
  crumbs: [["Law Firm Marketing", "/law-firm-marketing"], ["Canada", "/law-firm-marketing/canada"], ["Toronto", PATH]],
  h1: ["", "Law Firm Marketing", "in Toronto"],
  intro: (
    <>
      The Law Society of Ontario lists 46,652 lawyers practising law in the province, and Toronto is its largest market. We help Toronto personal injury firms reach people across the GTA with Facebook and Instagram ads in <strong className="text-stone-950">your own ad account</strong>, for a management fee, never per lead or per referral.
    </>
  ),
  answerQuestion: "Can Toronto lawyers say they are the \"best\" in Facebook ads?",
  answer:
    "Only with care. Commentary to Law Society of Ontario Rule 4.2-1 treats words like \"best\", \"super\" and \"#1\" as awards or rankings, which must genuinely reflect performance, come from a reasonable evaluative process and not be bought. Ads that state recovered amounts must also say past results are not necessarily indicative of future results.",
  rules: {
    source: "Law Society of Ontario, Rules of Professional Conduct",
    url: CH4,
    intro:
      "Toronto lawyers are regulated by the Law Society of Ontario. Our Canada page covers the licensing statement, referral fee cap and published contingency maximum; these are the other points that shape a Toronto campaign. This is a summary, not legal advice; your firm remains responsible for compliance.",
    points: [
      { rule: "Rule 4.2-1, Commentary [5]: awards and rankings", text: "Superlatives such as \"best\", \"super\" and \"#1\" count as awards or rankings. They breach the rule if they do not genuinely reflect performance, do not come from a reasonable evaluative process, or were conferred partly for a fee.", url: CH4 },
      { rule: "Rule 4.2-1, Commentary [3]: required disclosures", text: "Marketing must not be bait and switch, must clearly disclose any practice of referring clients to other licensees for a fee, and must say whether lawyers, paralegals or both will provide the services.", url: CH4 },
      { rule: "Rule 4.2-1, Commentary [2]: past results and tone", text: "Stating amounts recovered may breach the rule unless the ad says past results are not necessarily indicative of future results and that outcomes vary with the facts. Suggesting the lawyer is \"aggressive\" is also flagged.", url: CH4 },
      { rule: "Rules 3.6-2 and 3.6-2.1: contingency fees", text: "No contingency fees in family or criminal matters. Before signing, clients must get the Law Society guide \"Contingency fees: What you need to know\", and the final bill must itemise the settlement, net amount and fees.", url: CH3 },
      { rule: "Rule 3.6-2.2, Commentary [2]: charging above your maximum", text: "A lawyer may charge more than their published maximum contingency percentage only if they disclose it to the client and then publish the higher rate as their new maximum.", url: CH3 },
      { rule: "Rule 4.3-1: specialists", text: "A lawyer may not advertise as a specialist unless certified by the Law Society.", url: CH4 },
    ],
    note: "Every ad and landing page is approved by your firm before launch. Our fee is for marketing, not a reward for referrals.",
  },
  market: {
    intro: (
      <>
        The Law Society of Ontario&apos;s 2025 Annual Report, the Federation of Law Societies&apos; 2025 statistics and Transport Canada&apos;s 2024 collision statistics describe the Ontario market. No source we checked gives lawyer counts for the City of Toronto alone.
      </>
    ),
    facts: [
      { label: "Lawyers practising law in Ontario, 2025", value: "46,652", source: "Law Society of Ontario, Annual Report 2025", url: AR },
      { label: "Lawyer licensees in Ontario, 2025", value: "61,861", source: "Law Society of Ontario, Annual Report 2025", url: AR },
      { label: "Paralegals providing legal services in Ontario", value: "4,580", source: "Law Society of Ontario, Annual Report 2025", url: AR },
      { label: "Sole practitioners in Ontario", value: "9,148", source: "Federation of Law Societies, Statistics Report 2025", url: FLSC },
      { label: "Ontario road injuries per 100,000 people, 2024", value: "233.4", source: "Transport Canada, collision statistics 2024", url: TC },
      { label: "Ontario road deaths per 100,000 people, 2024", value: "3.8", source: "Transport Canada, collision statistics 2024", url: TC },
    ],
    outro: (
      <>
        Canada&apos;s rates were 313.4 injuries and 4.9 deaths per 100,000 people, and Transport Canada counted 2,050 road deaths nationally in 2024, the highest in 12 years. Ontario&apos;s 2024 figures are marked preliminary.
      </>
    ),
  },
  caseTitle: ["What we set up for", "Toronto firms"],
  caseIntro: (
    <>
      Each matter type runs as its own campaign across the GTA areas you serve, with enquiries coming through your own form. See <Link href="/personal-injury-marketing" className={A}>personal injury marketing</Link>.
    </>
  ),
  caseTypes: [
    { title: "Motor vehicle accident campaigns", text: "Car, pedestrian and cycling injuries as separate campaigns.", href: "/car-accident-leads" },
    { title: "Facebook and Instagram ads", text: "Campaigns in your firm's own ad account.", href: "/facebook-ads-for-lawyers" },
    { title: "Screening and intake", text: "Questions on what happened and when, then fast follow-up.", href: "/legal-intake" },
    { title: "Tracking to signed clients", text: "Each signed client tied back to the ad that produced it.", href: "/tracking-and-attribution" },
  ],
  proofTitle: INTL_PROOF_TITLE,
  proofIntro:
    "We have not published results from Toronto firms yet. These are US campaigns: 530 leads in 7 days for a Texas personal injury firm, 76 MVA leads in 5 days and 203 MVA leads in 21 days. Past results do not guarantee future results.",
  approach: {
    title: "How we run campaigns for Toronto firms",
    paras: [
      "Toronto ads avoid unearned superlatives such as \"best\" or \"#1\", carry the required wording whenever a recovered amount is mentioned, and say clearly whether lawyers, paralegals or both will handle the matter.",
      "Where your firm advertises contingency fees, landing pages show your published maximum percentage, and intake hands each new client the Law Society's contingency fee guide before signing.",
      <>Campaign areas follow the GTA cities you serve, from North York and Scarborough to Mississauga, Brampton and Hamilton. Read the rules for other provinces on our <Link href="/law-firm-marketing/canada" className={A}>Canada law firm marketing</Link> page.</>,
    ],
  },
  nearby: {
    title: "GTA areas we cover",
    intro: "Campaigns can cover the Greater Toronto Area or the cities where your firm takes matters, including:",
    places: ["Mississauga", "Brampton", "Vaughan", "Markham", "Richmond Hill", "Scarborough", "North York", "Etobicoke", "Oakville", "Burlington", "Pickering", "Ajax", "Oshawa", "Hamilton"],
  },
  links: [
    { label: "Law firm marketing in Canada", href: "/law-firm-marketing/canada" },
    { label: "Vancouver law firm marketing", href: "/law-firm-marketing/canada/vancouver" },
    { label: "Facebook ads for lawyers", href: "/facebook-ads-for-lawyers" },
    { label: "Personal injury marketing", href: "/personal-injury-marketing" },
    { label: "Legal intake", href: "/legal-intake" },
    { label: "All law firm pages", href: "/law-firms" },
  ],
  siblings: { title: "Law firm marketing in other areas", links: [...countryLinks("Canada"), ...INTL_LINKS.filter(([, h]) => !countryLinks("Canada").some(([, x]) => x === h))] },
  regulator: "your law society",
  formNote: "Every campaign is planned around Law Society of Ontario rules and approved by your firm.",
  pricing: INTL_PRICING,
  hideCostTable: true,
  faqs: [
    { q: "Can Toronto firms say they are the \"best\" or \"#1\" in ads?", a: "The Law Society of Ontario treats \"best\", \"super\" and \"#1\" as awards or rankings under Rule 4.2-1. They must genuinely reflect performance, come from a reasonable evaluative process and not be bought, and the LSO says internet advertising needs particular care." },
    { q: "Can we offer contingency fees for family or criminal matters?", a: "No. Under LSO Rule 3.6-2, contingency fee agreements are not permitted in family law or criminal and quasi-criminal matters. For other matters, the client must receive the Law Society guide \"Contingency fees: What you need to know\" before signing." },
    { q: "What if we charge more than our published maximum contingency fee?", a: "The commentary to LSO Rule 3.6-2.2 allows a higher rate only if the lawyer tells the client the percentage exceeds their published maximum and then publishes the higher rate as their new maximum." },
    { q: "How many lawyers practise in Ontario?", a: "The Law Society of Ontario's 2025 Annual Report lists 46,652 lawyers practising law and 61,861 lawyer licensees, plus 4,580 paralegals providing legal services. The Federation of Law Societies counts 9,148 sole practitioners in Ontario." },
    { q: "How do Ontario's road casualty rates compare with Canada's?", a: "Transport Canada's 2024 statistics show Ontario at 3.8 road deaths and 233.4 injuries per 100,000 people, against 4.9 and 313.4 for Canada. Ontario's 2024 data is preliminary." },
    { q: "Do you have results from Toronto firms?", a: "Not yet published. Our published legal results are US campaigns, including 530 leads in 7 days for a Texas personal injury firm." },
  ],
};

export default function TorontoLawFirmMarketingPage() {
  return <CityPage c={config} />;
}

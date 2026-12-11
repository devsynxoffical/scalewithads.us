import type { Metadata } from "next";
import Link from "next/link";
import { CityPage, type CityPageConfig } from "@/components/leads/CityPage";
import { pageMeta } from "@/lib/seo";
import { INTL_PRICING, INTL_PROOF_TITLE, INTL_SIBLINGS } from "@/lib/intl";

const PATH = "/law-firm-marketing/canada";
const A = "font-bold text-purple-700 underline underline-offset-4";
const FLSC_CODE = "https://flsc.ca/wp-content/uploads/2024/11/2024-Model-Code-of-Professional-Conduct.pdf";
const LSO_CH4 = "https://lso.ca/about-lso/legislation-rules/rules-of-professional-conduct/chapter-4";
const LSO_CH3 = "https://lso.ca/about-lso/legislation-rules/rules-of-professional-conduct/chapter-3";
const LSBC = "https://www.lawsociety.bc.ca/support-and-resources-for-lawyers/act-rules-and-code/code-of-professional-conduct-for-british-columbia/chapter-4-%E2%80%93-marketing-of-legal-services/";
const FLSC_STATS = "https://flsc.ca/wp-content/uploads/2026/06/FederationStatisticsReport2025.pdf";
const TC = "https://tc.canada.ca/en/road-transportation/statistics-data/canadian-motor-vehicle-traffic-collision-statistics-2023";

export const metadata: Metadata = pageMeta({
  title: "Law Firm Marketing in Canada: Meta Ads Within Law Society Rules",
  description:
    "Law firm marketing in Canada: Facebook and Instagram ads in your own ad account, planned around FLSC and Law Society of Ontario marketing and referral fee rules.",
  path: PATH,
});

const config: CityPageConfig = {
  path: PATH,
  place: "Canada",
  placeType: "Country",
  crumbs: [["Law Firm Marketing", "/law-firm-marketing"], ["Canada", PATH]],
  h1: ["", "Law Firm Marketing", "in Canada"],
  intro: (
    <>
      Canadian law societies allow marketing that is true, verifiable and not misleading, and Ontario adds its own rules on contingency fee advertising and referral rewards. We run Facebook and Instagram campaigns for Canadian firms in <strong className="text-stone-950">your own ad account</strong>, for a management fee, never per lead.
    </>
  ),
  answerQuestion: "Can Canadian law firms advertise on Facebook and Instagram?",
  answer:
    "Yes. The Federation of Law Societies of Canada Model Code (rule 4.2-1) allows lawyers to market their services if the marketing is demonstrably true, accurate and verifiable, not misleading, and in the public interest. Ontario lawyers who market contingency fees must publish a maximum contingency fee percentage on their website, and no lawyer may reward a non-lawyer for referrals. That is why we charge a management fee for ads in your own account, not a price per lead.",
  rules: {
    source: "Federation of Law Societies of Canada, Model Code of Professional Conduct (2024)",
    url: FLSC_CODE,
    intro:
      "Each province has its own law society, and most follow the Federation's Model Code. These are the points that shape every Canadian campaign we plan, from the Model Code and the Law Society of Ontario and Law Society of British Columbia rules. This is a summary, not legal advice; your firm remains responsible for compliance.",
    points: [
      { rule: "FLSC Model Code 4.2-1: marketing test", text: "Marketing must be demonstrably true, accurate and verifiable, not misleading, and in the public interest. The commentary flags dollar amounts or past success without a statement that past results are not necessarily indicative of future results, claims of superiority and emotional testimonials.", url: FLSC_CODE },
      { rule: "LSO Rules 4.2-1.1 and 4.2-1.2 (Ontario)", text: "Every marketing piece must state that the person is licensed as a lawyer, and marketing \"second opinion\" services is prohibited.", url: LSO_CH4 },
      { rule: "LSO Rules 4.2-2.2 and 3.6-2.2: contingency fees", text: "A lawyer who markets on a contingency basis must publish a general maximum contingency fee percentage on their website, or give it at first contact if they have no website.", url: LSO_CH4 },
      { rule: "LSO Rule 3.6-7: no rewards to non-licensees", text: "A lawyer may not share fees with, or give any financial or other reward for referrals to, anyone who is not a lawyer or paralegal.", url: LSO_CH3 },
      { rule: "LSO Rule 3.6-6.1: referral fee cap", text: "Referral fees between licensees are capped at 15% of the first $50,000 of fees plus 5% of additional fees, to a maximum of $25,000, with a signed referral agreement in the Law Society's form.", url: LSO_CH3 },
      { rule: "Law Society of BC Rule 4.2-5", text: "Marketing must not be false, unverifiable or misleading, must not exploit physical or emotional vulnerability, and must not create an unjustified expectation about results.", url: LSBC },
    ],
    note: "Quebec lawyers are regulated by the Barreau du Québec, with its own rules, so Quebec campaigns are planned around the Barreau's rules. Every ad and landing page is approved by your firm before launch.",
  },
  market: {
    intro: (
      <>
        Federation statistics and Transport Canada&apos;s collision data show the size of the profession and the demand for injury representation across the country.
      </>
    ),
    facts: [
      { label: "Active or practising members, all Canadian law societies", value: "117,467", source: "FLSC Statistics Report 2025", url: FLSC_STATS },
      { label: "Active or practising lawyers in Ontario", value: "46,654", source: "FLSC Statistics Report 2025", url: FLSC_STATS },
      { label: "Active or practising members, Barreau du Québec", value: "31,501", source: "FLSC Statistics Report 2025", url: FLSC_STATS },
      { label: "Motor vehicle fatalities in Canada, 2023", value: "1,964", source: "Transport Canada, collision statistics 2023", url: TC },
      { label: "Serious injuries from road collisions, 2023", value: "9,261", source: "Transport Canada, collision statistics 2023", url: TC },
      { label: "Total road collision injuries, 2023", value: "118,838", source: "Transport Canada, collision statistics 2023", url: TC },
    ],
    outro: (
      <>
        Transport Canada notes that 2023 had the highest number of road fatalities in 10 years, at 4.9 per 100,000 population. The member total includes 3,533 Quebec notaries.
      </>
    ),
  },
  caseTitle: ["What we set up for", "Canadian firms"],
  caseIntro: (
    <>
      The same system we run for US firms, adapted to your province&apos;s rules. Personal injury is the most common starting point, run as separate campaigns by case type. See <Link href="/personal-injury-marketing" className={A}>personal injury marketing</Link> for the full approach.
    </>
  ),
  caseTypes: [
    { title: "Facebook and Instagram ads", text: "Campaigns in your firm's own ad account, approved by your firm.", href: "/facebook-ads-for-lawyers" },
    { title: "Screening and intake", text: "Questions on what happened and when, then fast follow-up.", href: "/legal-intake" },
    { title: "Tracking to signed clients", text: "Each signed client tied back to the ad that produced it.", href: "/tracking-and-attribution" },
    { title: "Personal injury campaigns", text: "Car, truck and motorcycle crashes as separate campaigns.", href: "/personal-injury-lead-generation" },
  ],
  proofTitle: INTL_PROOF_TITLE,
  proofIntro:
    "We have not published results from Canadian firms yet. These are US campaigns: 530 leads in 7 days for a Texas personal injury firm, 76 MVA leads in 5 days and 203 MVA leads in 21 days. Past results are not necessarily indicative of future results.",
  approach: {
    title: "How we run campaigns for Canadian firms",
    paras: [
      "We start with your province, your practice areas and your law society's marketing rules. Ads and landing pages state that the lawyer is licensed, avoid claims of superiority and emotional testimonials, and pair any past result with the required statement. If you market contingency fees in Ontario, your maximum percentage is published on your website before the ads run.",
      "Campaigns run in your own Meta ad account, billed in the currency your firm sets. Our fee is a flat management fee, not a payment per lead or per client, so there is no reward for referrals to a non-licensee.",
      <>Leads are screened, followed up fast and tracked to signed clients. Read about <Link href="/legal-intake" className={A}>legal intake</Link> and how we run <Link href="/facebook-ads-for-lawyers" className={A}>Facebook ads for lawyers</Link>.</>,
    ],
  },
  nearby: {
    title: "Canadian markets we cover",
    intro: "Campaigns can cover one province or focus on the metro areas where your firm takes cases, including:",
    places: ["Toronto", "Vancouver", "Montreal", "Calgary", "Edmonton", "Ottawa", "Winnipeg", "Mississauga", "Hamilton", "Halifax"],
  },
  links: [
    { label: "Law firm marketing (US)", href: "/law-firm-marketing" },
    { label: "All law firm pages", href: "/law-firms" },
    { label: "Facebook ads for lawyers", href: "/facebook-ads-for-lawyers" },
    { label: "Personal injury marketing", href: "/personal-injury-marketing" },
    { label: "Legal intake", href: "/legal-intake" },
    { label: "Cost per case calculator", href: "/cost-per-signed-case-calculator" },
    { label: "Toronto law firm marketing", href: "/law-firm-marketing/canada/toronto" },
    { label: "Vancouver law firm marketing", href: "/law-firm-marketing/canada/vancouver" },
  ],
  siblings: INTL_SIBLINGS,
  regulator: "your law society",
  formNote: "Marketing rules differ by province. Every campaign is planned around your law society's rules and approved by your firm.",
  pricing: INTL_PRICING,
  hideCostTable: true,
  faqs: [
    { q: "Can Canadian law firms advertise on Facebook and Instagram?", a: "Yes. The FLSC Model Code rule 4.2-1 allows marketing that is demonstrably true, accurate and verifiable, not misleading, and in the public interest." },
    { q: "Can our ads mention settlement amounts?", a: "The Model Code commentary flags dollar amounts or past success unless paired with a statement that past results are not necessarily indicative of future results." },
    { q: "Can we use client testimonials in ads?", a: "The FLSC and Law Society of Ontario commentary flags testimonials or endorsements that contain emotional appeals, so testimonials need to stay factual." },
    { q: "We advertise no win, no fee in Ontario. What do we need?", a: "Under LSO Rules 4.2-2.2 and 3.6-2.2, a lawyer who markets on a contingency basis must publish a maximum contingency fee percentage on their website." },
    { q: "Can we pay a marketing agency per lead or per signed case?", a: "LSO Rule 3.6-7 bars any financial or other reward to a non-lawyer or non-paralegal for referrals. We charge a flat management fee for ads in your own account instead." },
    { q: "Do you have results from Canadian firms?", a: "Not yet published. Our published legal results are US campaigns, including 530 leads in 7 days for a Texas personal injury firm." },
  ],
};

export default function CanadaLawFirmMarketingPage() {
  return <CityPage c={config} />;
}

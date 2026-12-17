import type { Metadata } from "next";
import Link from "next/link";
import { CityPage, type CityPageConfig } from "@/components/leads/CityPage";
import { pageMeta } from "@/lib/seo";
import { INTL_LINKS, INTL_PRICING, INTL_PROOF_TITLE } from "@/lib/intl";
import { countryLinks } from "@/lib/locations";

const PATH = "/law-firm-marketing/canada/vancouver";
const A = "font-bold text-purple-700 underline underline-offset-4";
const CH4 = "https://www.lawsociety.bc.ca/for-lawyers/act-rules-and-code/code-of-professional-conduct/chapter-4-%e2%80%93-marketing-of-legal-services/";
const CH3 = "https://www.lawsociety.bc.ca/for-lawyers/act-rules-and-code/code-of-professional-conduct/chapter-3-%E2%80%93-relationship-to-clients/";
const P8 = "https://www.lawsociety.bc.ca/for-lawyers/act-rules-and-code/law-society-rules/part-8-%E2%80%93-lawyers%E2%80%99-fees/";
const AR = "https://www.lawsociety.bc.ca/getContentAsset/d2390cf5-c73c-4bfb-ade1-6939e476073c/dfc3d011-8f63-43f6-9ed8-4b444333a1d0/LSBC_AnnualReport_25_26-07-27-FINAL.pdf?language=en-CA";
const FLSC = "https://flsc.ca/wp-content/uploads/2026/06/FederationStatisticsReport2025.pdf";
const TC = "https://tc.canada.ca/en/road-transportation/statistics-data/canadian-motor-vehicle-traffic-collision-statistics/2024/canadian-motor-vehicle-traffic-collision-statistics-2024";

export const metadata: Metadata = pageMeta({
  title: "Law Firm Marketing in Vancouver: Meta Ads for BC Lawyers",
  description:
    "Law firm marketing for Vancouver PI lawyers: Facebook and Instagram ads in your own account, planned around Law Society of BC rules and fee caps.",
  path: PATH,
});

const config: CityPageConfig = {
  path: PATH,
  place: "Vancouver",
  placeType: "City",
  state: "British Columbia",
  crumbs: [["Law Firm Marketing", "/law-firm-marketing"], ["Canada", "/law-firm-marketing/canada"], ["Vancouver", PATH]],
  h1: ["", "Law Firm Marketing", "in Vancouver"],
  intro: (
    <>
      808 British Columbia lawyers reported motor vehicle plaintiff work in the Law Society of BC&apos;s 2025 Annual Report, out of 15,081 practising lawyers. We help Vancouver personal injury firms reach people across Metro Vancouver with Facebook and Instagram ads in <strong className="text-stone-950">your own ad account</strong>, for a management fee, never per referral.
    </>
  ),
  answerQuestion: "Can a Vancouver law firm pay a marketing company per referral?",
  answer:
    "No. BC Code rule 3.6-7 bars giving any financial or other reward for the referral of clients to anyone other than another lawyer, though reasonable spending on promotion that might bring referrals generally is allowed. That is why we charge a management fee for ads in your own account, not a price per lead.",
  rules: {
    source: "Law Society of British Columbia, Code of Professional Conduct and Law Society Rules",
    url: CH4,
    intro:
      "Vancouver lawyers are regulated by the Law Society of British Columbia. Our Canada page covers the general BC marketing standard; these are the points that matter most for personal injury marketing in Vancouver. This is a summary, not legal advice; your firm remains responsible for compliance.",
    points: [
      { rule: "Law Society Rule 8-2: contingency fee caps", text: "Without court approval, the maximum contingent fee through trial is 33 1/3% of the amount recovered in a motor vehicle personal injury or wrongful death claim, and 40% in any other personal injury or wrongful death claim.", url: P8 },
      { rule: "Rules 8-3 and 8-4: the agreement", text: "A contingent fee agreement must be in writing, state the client's right to have it examined by a Supreme Court registrar within 3 months, and prominently state the 33 1/3% or 40% maximum.", url: P8 },
      { rule: "Code rule 3.6-7: referral rewards", text: "A lawyer must not share fees with, or give any reward for referrals to, anyone other than another lawyer. Reasonable spending on promotion that might bring referrals generally is allowed.", url: CH3 },
      { rule: "Code rules 4.3-1 and 4.3-0.1: specialists", text: "Unless authorised, a lawyer must not use \"specialist\" or a similar title in marketing. A lawyer may state a preferred practice area only if they regularly practise in it.", url: CH4 },
      { rule: "Code rules 4.2-3 and 4.2-4: what counts as marketing", text: "The marketing rules cover any activity that identifies a lawyer, including ads, directory listings and public appearances.", url: CH4 },
      { rule: "Code rule 4.2-8: non-lawyers in marketing", text: "Paralegals, articled students and other non-lawyers may not be listed in marketing without making clear they are not entitled to practise law in BC.", url: CH4 },
    ],
    note: "Every ad and landing page is approved by your firm before launch. Our fee is for marketing, not a reward for referrals.",
  },
  market: {
    intro: (
      <>
        The Law Society of BC&apos;s 2025 Annual Report, the Federation of Law Societies&apos; 2025 statistics and Transport Canada&apos;s 2024 collision statistics describe the BC market. Lawyers may report more than one practice area, and no source we checked gives counts for the City of Vancouver alone.
      </>
    ),
    facts: [
      { label: "Practising lawyers in British Columbia, 2025", value: "15,081", source: "Law Society of BC, 2025 Annual Report", url: AR },
      { label: "BC lawyers doing motor vehicle plaintiff work", value: "808", source: "Law Society of BC, 2025 Annual Report", url: AR },
      { label: "BC lawyers doing civil litigation plaintiff work", value: "3,953", source: "Law Society of BC, 2025 Annual Report", url: AR },
      { label: "Sole practitioners in British Columbia", value: "3,254", source: "Federation of Law Societies, Statistics Report 2025", url: FLSC },
      { label: "BC road deaths per 100,000 people, 2024", value: "5.2", source: "Transport Canada, collision statistics 2024", url: TC },
      { label: "BC road injuries per 100,000 people, 2024", value: "210.8", source: "Transport Canada, collision statistics 2024", url: TC },
    ],
    outro: (
      <>
        BC&apos;s road death rate of 5.2 per 100,000 was above Canada&apos;s 4.9 in 2024, and Transport Canada counted 2,050 road deaths nationally that year, the highest in 12 years.
      </>
    ),
  },
  caseTitle: ["What we set up for", "Vancouver firms"],
  caseIntro: (
    <>
      Each matter type runs as its own campaign across the Metro Vancouver areas you serve, with enquiries coming through your own form. See <Link href="/personal-injury-marketing" className={A}>personal injury marketing</Link>.
    </>
  ),
  caseTypes: [
    { title: "Motor vehicle injury campaigns", text: "Car, pedestrian and cycling injuries as separate campaigns.", href: "/car-accident-leads" },
    { title: "Facebook and Instagram ads", text: "Campaigns in your firm's own ad account.", href: "/facebook-ads-for-lawyers" },
    { title: "Screening and intake", text: "Questions on what happened and when, then fast follow-up.", href: "/legal-intake" },
    { title: "Tracking to signed clients", text: "Each signed client tied back to the ad that produced it.", href: "/tracking-and-attribution" },
  ],
  proofTitle: INTL_PROOF_TITLE,
  proofIntro:
    "We have not published results from Vancouver firms yet. These are US campaigns: 530 leads in 7 days for a Texas personal injury firm, 76 MVA leads in 5 days and 203 MVA leads in 21 days. Past results do not guarantee future results.",
  approach: {
    title: "How we run campaigns for Vancouver firms",
    paras: [
      "Where your ads mention contingency fees, landing pages state the applicable cap: 33 1/3% for motor vehicle injury claims and 40% for other injury claims, unless a court approves more. Practice areas are listed only where your lawyers regularly practise.",
      "Campaign areas follow the parts of Metro Vancouver and the Fraser Valley your firm serves, from Burnaby and Surrey to Richmond, Coquitlam and Abbotsford. Any paralegal named in an ad is clearly marked as not entitled to practise law.",
      <>Enquiries are screened, followed up fast and tracked to signed clients. Read the rules for other provinces on our <Link href="/law-firm-marketing/canada" className={A}>Canada law firm marketing</Link> page.</>,
    ],
  },
  nearby: {
    title: "Metro Vancouver areas we cover",
    intro: "Campaigns can cover Metro Vancouver or the cities where your firm takes matters, including:",
    places: ["Burnaby", "Surrey", "Richmond", "Coquitlam", "North Vancouver", "West Vancouver", "New Westminster", "Delta", "Langley", "Port Coquitlam", "Maple Ridge", "Abbotsford"],
  },
  links: [
    { label: "Law firm marketing in Canada", href: "/law-firm-marketing/canada" },
    { label: "Toronto law firm marketing", href: "/law-firm-marketing/canada/toronto" },
    { label: "Facebook ads for lawyers", href: "/facebook-ads-for-lawyers" },
    { label: "Personal injury marketing", href: "/personal-injury-marketing" },
    { label: "Legal intake", href: "/legal-intake" },
    { label: "All law firm pages", href: "/law-firms" },
  ],
  siblings: { title: "Law firm marketing in other areas", links: [...countryLinks("Canada"), ...INTL_LINKS.filter(([, h]) => !countryLinks("Canada").some(([, x]) => x === h))] },
  regulator: "your law society",
  formNote: "Every campaign is planned around Law Society of BC rules and approved by your firm.",
  pricing: INTL_PRICING,
  hideCostTable: true,
  faqs: [
    { q: "What is the maximum contingency fee for a car accident claim in BC?", a: "Under Law Society of BC Rule 8-2, without court approval a lawyer may charge at most 33 1/3% of the amount recovered in a motor vehicle personal injury or wrongful death claim, and 40% in other personal injury claims, through trial but not appeals." },
    { q: "What must a BC contingent fee agreement include?", a: "Under Law Society Rules 8-3 and 8-4, it must be in writing, tell the client they can apply to a Supreme Court registrar within 3 months to have it examined, and prominently state the applicable 33 1/3% or 40% maximum." },
    { q: "Can a Vancouver firm pay a marketing company per referral?", a: "BC Code rule 3.6-7 bars giving any reward for referrals to anyone other than another lawyer. Reasonable spending on promotion that might bring referrals generally is allowed, which is why we charge a management fee." },
    { q: "Can we call our lawyers specialists in Facebook ads?", a: "Not unless authorised. BC Code rule 4.3-1 bars the title \"specialist\" or any similar designation in marketing. Under rule 4.3-0.1, a lawyer may state a preferred practice area if they regularly practise in it." },
    { q: "How many lawyers practise in British Columbia?", a: "The Law Society of BC's 2025 Annual Report shows 15,081 practising lawyers, with 808 reporting motor vehicle plaintiff work and 3,953 civil litigation plaintiff work. The Federation of Law Societies counts 3,254 sole practitioners in BC." },
    { q: "Do you have results from Vancouver firms?", a: "Not yet published. Our published legal results are US campaigns, including 530 leads in 7 days for a Texas personal injury firm." },
  ],
};

export default function VancouverLawFirmMarketingPage() {
  return <CityPage c={config} />;
}

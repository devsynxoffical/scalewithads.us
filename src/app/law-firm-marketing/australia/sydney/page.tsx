import type { Metadata } from "next";
import Link from "next/link";
import { CityPage, type CityPageConfig } from "@/components/leads/CityPage";
import { pageMeta } from "@/lib/seo";
import { INTL_LINKS, INTL_PRICING, INTL_PROOF_TITLE } from "@/lib/intl";
import { countryLinks } from "@/lib/locations";

const PATH = "/law-firm-marketing/australia/sydney";
const A = "font-bold text-purple-700 underline underline-offset-4";
const NSW_ADS = "https://www.lawsociety.com.au/practising-law-in-NSW/ethics-and-compliance/regulatory-compliance/advertising-legal-services";
const SPEC = "https://www.lawsociety.com.au/specialist-accreditation/promoting-your-accreditation";
const MUTUAL = "https://www.lawsociety.com.au/specialist-accreditation/recognition-in-other-states";
const COSTS = "https://www.lawsociety.com.au/sites/default/files/2018-05/Costs%20disclosure.pdf";
const STATS = "https://www.lawsociety.com.au/sites/default/files/2026-07/202606%20Practising%20Solicitor%20Statistics%20-%20Jun%202026.pdf";
const PROFILE = "https://www.lawsociety.com.au/sites/default/files/2025-06/2024%20National%20Profile%20of%20Solicitors%20-%20Final.pdf";

export const metadata: Metadata = pageMeta({
  title: "Law Firm Marketing in Sydney: Meta Ads for Solicitors",
  description:
    "Law firm marketing for Sydney solicitors: Facebook and Instagram ads in your own account, planned around Rule 36 and Uniform Law costs disclosure.",
  path: PATH,
});

const config: CityPageConfig = {
  path: PATH,
  place: "Sydney",
  placeType: "City",
  state: "New South Wales",
  crumbs: [["Law Firm Marketing", "/law-firm-marketing"], ["Australia", "/law-firm-marketing/australia"], ["Sydney", PATH]],
  h1: ["", "Law Firm Marketing", "in Sydney"],
  intro: (
    <>
      At 30 June 2026, the Law Society of NSW recorded 21,872 practising solicitors in the &quot;City&quot; category and 14,835 in suburban Sydney. To stand out in that market, we help Sydney firms run Facebook and Instagram ads in <strong className="text-stone-950">your own ad account</strong>, for a management fee, never per lead.
    </>
  ),
  answerQuestion: "Can Sydney law firms advertise personal injury services on Facebook?",
  answer:
    "Yes. The Law Society of NSW says the Legal Profession Uniform Law does not include the personal injury advertising ban that existed under the repealed 2005 Regulation. Ads must still meet Australian Solicitors' Conduct Rule 36, which bars false, misleading, deceptive or offensive advertising, and only accredited solicitors may be promoted as accredited specialists.",
  rules: {
    source: "Law Society of NSW, advertising and specialist accreditation guidance",
    url: NSW_ADS,
    intro:
      "Sydney solicitors are bound by the Legal Profession Uniform Law and the Australian Solicitors' Conduct Rules. Our Australia page covers the differences between states; these are the points that shape a Sydney campaign. This is a summary, not legal advice; your firm remains responsible for compliance.",
    points: [
      { rule: "Australian Solicitors' Conduct Rule 36", text: "Advertising, marketing or promotion must not be false, misleading or deceptive, offensive, or prohibited by law.", url: NSW_ADS },
      { rule: "NSW: personal injury advertising", text: "The Uniform Law does not include the personal injury advertising ban that existed under the repealed Legal Profession Regulation 2005.", url: NSW_ADS },
      { rule: "Specialist accreditation belongs to the person", text: "Accreditation belongs to an individual, not the firm. Only specialists who renew each year may promote themselves as Accredited Specialists, and the official logos cannot be altered.", url: SPEC },
      { rule: "Interstate specialists", text: "A specialist accredited in another state may be able to have that accreditation recognised in NSW. Without NSW accreditation or recognition, avoid \"accredited specialist\" claims.", url: MUTUAL },
      { rule: "Uniform Law section 174: costs disclosure", text: "Costs disclosure must be in writing, given when or soon after instructions, and cover how costs are calculated and an estimate of total costs.", url: COSTS },
      { rule: "Uniform Law section 178: failure to disclose", text: "If a firm breaks the disclosure rules, the costs agreement is void, the client need not pay until costs are assessed, and the breach may lead to discipline. Fee wording in ads should match.", url: COSTS },
    ],
    note: "Every ad and landing page is approved by your firm before launch. If your firm also takes matters in Queensland, those ads are planned separately, because Queensland limits personal injury advertising.",
  },
  market: {
    intro: (
      <>
        The Law Society of NSW&apos;s June 2026 practising solicitor statistics and its 2024 National Profile of Solicitors show how crowded the Sydney market is. Location is based on each solicitor&apos;s principal place of practice.
      </>
    ),
    facts: [
      { label: "NSW solicitors in the \"City\" category, June 2026", value: "21,872", source: "Law Society of NSW, practising solicitor statistics", url: STATS },
      { label: "NSW solicitors in suburban Sydney, June 2026", value: "14,835", source: "Law Society of NSW, practising solicitor statistics", url: STATS },
      { label: "Principals of a law practice in NSW", value: "10,727", source: "Law Society of NSW, practising solicitor statistics", url: STATS },
      { label: "NSW sole practitioners, June 2026", value: "3,538", source: "Law Society of NSW, practising solicitor statistics", url: STATS },
      { label: "Private law practices in NSW, 2024", value: "7,487", source: "2024 National Profile of Solicitors", url: PROFILE },
      { label: "Solicitors to residents in NSW, 2024", value: "1 to 206", source: "2024 National Profile of Solicitors", url: PROFILE },
    ],
    outro: (
      <>
        82% of NSW private practices were sole practices in 2024. With that many small firms competing, a clear offer and fast follow-up matter more than a large budget.
      </>
    ),
  },
  caseTitle: ["What we set up for", "Sydney firms"],
  caseIntro: (
    <>
      The same system we run for US firms, adapted to NSW rules: ads to broad audiences, enquiries through your own form, and fee wording that matches your costs disclosure. See <Link href="/personal-injury-marketing" className={A}>personal injury marketing</Link>.
    </>
  ),
  caseTypes: [
    { title: "Personal injury campaigns", text: "Motor vehicle, public liability and work injury matters as separate campaigns.", href: "/personal-injury-lead-generation" },
    { title: "Facebook and Instagram ads", text: "Campaigns in your firm's own ad account.", href: "/facebook-ads-for-lawyers" },
    { title: "Screening and intake", text: "Questions on what happened and when, then fast follow-up.", href: "/legal-intake" },
    { title: "Tracking to signed clients", text: "Each signed client tied back to the ad that produced it.", href: "/tracking-and-attribution" },
  ],
  proofTitle: INTL_PROOF_TITLE,
  proofIntro:
    "We have not published results from Sydney firms yet. These are US campaigns: 530 leads in 7 days for a Texas personal injury firm, 76 MVA leads in 5 days and 203 MVA leads in 21 days. Past results do not guarantee future results.",
  approach: {
    title: "How we run campaigns for Sydney firms",
    paras: [
      "We set campaign areas to the parts of Sydney your firm serves, from the CBD and North Sydney to Parramatta, Penrith and Liverpool, and split motor vehicle, public liability and work injury matters into their own campaigns.",
      "Ads promote individual Accredited Specialists only where they hold current accreditation, never the firm as a whole, and any fee wording such as no win, no fee matches the costs disclosure your clients receive.",
      <>Enquiries are screened, followed up fast and tracked to signed clients. Read the rules for other states on our <Link href="/law-firm-marketing/australia" className={A}>Australia law firm marketing</Link> page.</>,
    ],
  },
  nearby: {
    title: "Sydney areas we cover",
    intro: "Campaigns can cover Greater Sydney or the areas where your firm takes matters, including:",
    places: ["Parramatta", "Penrith", "Liverpool", "Blacktown", "Bankstown", "Chatswood", "North Sydney", "Bondi Junction", "Hurstville", "Campbelltown", "Sutherland", "Newcastle", "Wollongong", "Central Coast"],
  },
  links: [
    { label: "Law firm marketing in Australia", href: "/law-firm-marketing/australia" },
    { label: "Facebook ads for lawyers", href: "/facebook-ads-for-lawyers" },
    { label: "Personal injury marketing", href: "/personal-injury-marketing" },
    { label: "Legal intake", href: "/legal-intake" },
    { label: "Tracking and attribution", href: "/tracking-and-attribution" },
    { label: "All law firm pages", href: "/law-firms" },
  ],
  siblings: { title: "Law firm marketing in other areas", links: [...countryLinks("Australia"), ...INTL_LINKS.filter(([, h]) => !countryLinks("Australia").some(([, x]) => x === h))] },
  regulator: "your state's rules",
  formNote: "Every campaign is planned around NSW rules and the Australian Solicitors' Conduct Rules, and approved by your firm.",
  pricing: INTL_PRICING,
  hideCostTable: true,
  faqs: [
    { q: "How many solicitors practise in Sydney?", a: "At 30 June 2026, the Law Society of NSW recorded 21,872 practising solicitors in the \"City\" category and 14,835 in suburban Sydney, out of 45,208 practising certificate holders in New South Wales. Location is based on principal place of practice." },
    { q: "Can a Sydney firm call itself an accredited specialist in ads?", a: "Only individual solicitors accredited by the Law Society of NSW, or recognised under its mutual recognition policy, should be promoted as specialists. Accreditation belongs to the individual, not the firm, must be renewed each year, and the official logos cannot be altered." },
    { q: "Do our ads and intake need to match costs disclosure rules?", a: "Yes. Under section 174 of the Uniform Law, costs disclosure must be in writing and include how costs are calculated and an estimate of total costs. Under section 178, failure to disclose can void the costs agreement and lead to disciplinary action." },
    { q: "How competitive is the Sydney legal market?", a: "The 2024 National Profile of Solicitors counted 7,487 private law practices in NSW, 82% of them sole practices, and one practising solicitor for every 206 residents." },
    { q: "Do you have results from Sydney firms?", a: "Not yet published. Our published legal results are US campaigns, including 530 leads in 7 days for a Texas personal injury firm." },
  ],
};

export default function SydneyLawFirmMarketingPage() {
  return <CityPage c={config} />;
}

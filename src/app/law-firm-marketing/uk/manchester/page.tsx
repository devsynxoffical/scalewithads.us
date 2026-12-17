import type { Metadata } from "next";
import Link from "next/link";
import { CityPage, type CityPageConfig } from "@/components/leads/CityPage";
import { pageMeta } from "@/lib/seo";
import { INTL_LINKS, INTL_PRICING, INTL_PROOF_TITLE } from "@/lib/intl";
import { countryLinks } from "@/lib/locations";

const PATH = "/law-firm-marketing/uk/manchester";
const A = "font-bold text-purple-700 underline underline-offset-4";
const CODE = "https://www.sra.org.uk/solicitors/standards-regulations/code-conduct-solicitors/";
const UNSOLICITED = "https://www.sra.org.uk/solicitors/guidance/unsolicited-approaches-advertising/";
const REFERRAL = "https://www.sra.org.uk/solicitors/guidance/prohibition-of-referral-fees-in-laspo-56-60/";
const TRANSPARENCY = "https://www.sra.org.uk/solicitors/standards-regulations/transparency-rules/";
const HVCC = "https://www.sra.org.uk/home/hot-topics/high-volume-consumer-claims/";
const NWNF = "https://www.sra.org.uk/consumers/choosing/no-win-no-fee/";
const RAS0401 = "https://assets.publishing.service.gov.uk/media/6a639951243ee000f7127faa/ras0401.ods";
const RAS0405 = "https://assets.publishing.service.gov.uk/media/6a639c2aabcde513b38b6eaf/ras0405.ods";

export const metadata: Metadata = pageMeta({
  title: "Law Firm Marketing in Manchester: Meta Ads for Solicitors",
  description:
    "Law firm marketing for Manchester solicitors: Facebook and Instagram ads in your own account, planned around SRA rules, with 2025 casualty data.",
  path: PATH,
});

const config: CityPageConfig = {
  path: PATH,
  place: "Manchester",
  placeType: "City",
  state: "England",
  crumbs: [["Law Firm Marketing", "/law-firm-marketing"], ["United Kingdom", "/law-firm-marketing/uk"], ["Manchester", PATH]],
  h1: ["", "Law Firm Marketing", "in Manchester"],
  intro: (
    <>
      Greater Manchester recorded 3,353 road casualties in 2025, and the Manchester city council area had the most of its ten boroughs, according to Department for Transport final results. We help Manchester personal injury solicitors reach people across the boroughs they serve with Facebook and Instagram ads in <strong className="text-stone-950">your own ad account</strong>, for a management fee, never per lead.
    </>
  ),
  answerQuestion: "How do Manchester solicitors get personal injury enquiries from Facebook ads?",
  answer:
    "Manchester firms run non-targeted Facebook and Instagram campaigns for each matter type across the Greater Manchester boroughs they serve, send people to the firm's own enquiry form, reply fast and track each enquiry to a signed client. SRA guidance allows non-intrusive, non-targeted social media advertising, and LASPO bans referral fees in personal injury, so we charge a management fee rather than a price per lead.",
  rules: {
    source: "SRA Code of Conduct for Solicitors, RELs and RFLs",
    url: CODE,
    intro:
      "Manchester solicitors are regulated by the Solicitors Regulation Authority, the same as the rest of England and Wales. The city has a large claims sector, and the SRA is paying close attention to high-volume claims firms. This is a summary, not legal advice; your firm remains responsible for compliance.",
    points: [
      { rule: "SRA high-volume consumer claims", text: "On its page updated 19 November 2026, the SRA reports 7 firms closed and 107 live investigations involving 70 firms, with concerns including client acquisition, referral arrangements and fee transparency.", url: HVCC },
      { rule: "LASPO sections 56 to 60: referral fees", text: "Referral fees for personal injury claims are banned. The SRA says a payment for each lead, or one that varies with the number of referrals, is likely to be a referral fee.", url: REFERRAL },
      { rule: "SRA Code paragraph 8.9: no targeted approaches", text: "No unsolicited approaches to members of the public other than current or former clients. Online and social media advertising is allowed if it is non-intrusive and non-targeted.", url: UNSOLICITED },
      { rule: "SRA Code paragraph 8.7: pricing information", text: "Clients must get the best possible information about how their matter will be priced, both at the start and as it goes on, including the likely overall cost.", url: CODE },
      { rule: "SRA Transparency Rules 1 and 2", text: "Published prices are required only for listed services, and personal injury is not one of them. Every firm must still publish its complaints procedure.", url: TRANSPARENCY },
      { rule: "No win, no fee cooling-off", text: "The SRA's consumer guide says the cooling-off period on a no win, no fee agreement is usually 14 days, and clients may be charged to cancel after it.", url: NWNF },
    ],
    note: "Every ad and landing page is approved by your firm before launch. We do not buy or sell enquiries, and we do not message people directly.",
  },
  market: {
    intro: (
      <>
        Department for Transport final results for 2025, published on 30 July 2026, give road casualty figures for the Greater Manchester police force area and each of its ten boroughs. These are casualties reported to the police, so they do not capture every injury that leads to a claim.
      </>
    ),
    facts: [
      { label: "Road casualties, Greater Manchester, 2025", value: "3,353", source: "DfT table RAS0401", url: RAS0401 },
      { label: "Killed or seriously injured, Greater Manchester, 2025", value: "1,042", source: "DfT table RAS0401 (adjusted)", url: RAS0401 },
      { label: "People killed, Greater Manchester, 2025", value: "45", source: "DfT table RAS0401", url: RAS0401 },
      { label: "Road casualties, Manchester city council area, 2025", value: "848", source: "DfT table RAS0405", url: RAS0405 },
      { label: "Killed or seriously injured, Manchester city, 2025", value: "281", source: "DfT table RAS0405", url: RAS0405 },
      { label: "Road casualties, Bolton, second highest borough, 2025", value: "381", source: "DfT table RAS0405", url: RAS0405 },
    ],
    outro: (
      <>
        Greater Manchester&apos;s total fell from 3,541 in 2024, but killed or seriously injured casualties in the Manchester city council area rose from 194 in 2023 to 266 in 2024 and 281 in 2025. Salford was third with 369 casualties.
      </>
    ),
  },
  caseTitle: ["What we set up for", "Manchester firms"],
  caseIntro: (
    <>
      Each matter type runs as its own campaign, shown to broad audiences in the boroughs you serve, with enquiries coming through your own form. See <Link href="/personal-injury-marketing" className={A}>personal injury marketing</Link>.
    </>
  ),
  caseTypes: [
    { title: "Road traffic injury campaigns", text: "Drivers, passengers, cyclists and pedestrians as separate campaigns.", href: "/personal-injury-lead-generation" },
    { title: "Facebook and Instagram ads", text: "Non-targeted campaigns in your firm's own ad account.", href: "/facebook-ads-for-lawyers" },
    { title: "Screening and intake", text: "Questions on what happened and when, then fast follow-up.", href: "/legal-intake" },
    { title: "Tracking to signed clients", text: "Each signed client tied back to the ad that produced it.", href: "/tracking-and-attribution" },
  ],
  proofTitle: INTL_PROOF_TITLE,
  proofIntro:
    "We have not published results from Manchester firms yet. These are US campaigns: 530 leads in 7 days for a Texas personal injury firm, 76 MVA leads in 5 days and 203 MVA leads in 21 days. Past results do not guarantee future results.",
  approach: {
    title: "How we run campaigns for Manchester firms",
    paras: [
      "With the SRA investigating dozens of high-volume claims firms, how a firm gets its clients matters as much as how many it gets. We keep the model simple: your ads, in your own account, shown to broad audiences, with enquiries going straight to your firm and no payment per enquiry.",
      "We set campaign areas to the Greater Manchester boroughs your firm actually serves, from the city centre and Salford to Bolton, Stockport and Wigan, and state charges and no win, no fee terms accurately on every landing page.",
      <>Enquiries are screened, followed up fast and tracked to signed clients. Read the rules for the rest of the country on our <Link href="/law-firm-marketing/uk" className={A}>UK law firm marketing</Link> page.</>,
    ],
  },
  nearby: {
    title: "Greater Manchester areas we cover",
    intro: "Campaigns can cover all ten Greater Manchester boroughs or only the areas your firm serves, including:",
    places: ["Manchester", "Salford", "Trafford", "Stockport", "Bolton", "Bury", "Oldham", "Rochdale", "Tameside", "Wigan", "Altrincham", "Sale"],
  },
  links: [
    { label: "Law firm marketing in the UK", href: "/law-firm-marketing/uk" },
    { label: "London law firm marketing", href: "/law-firm-marketing/uk/london" },
    { label: "Facebook ads for lawyers", href: "/facebook-ads-for-lawyers" },
    { label: "Personal injury marketing", href: "/personal-injury-marketing" },
    { label: "Legal intake", href: "/legal-intake" },
    { label: "All law firm pages", href: "/law-firms" },
  ],
  siblings: { title: "Law firm marketing in other areas", links: [...countryLinks("United Kingdom"), ...INTL_LINKS.filter(([, h]) => !countryLinks("United Kingdom").some(([, x]) => x === h))] },
  regulator: "the SRA",
  formNote: "Every campaign is planned around SRA publicity rules and the CAP Code, and approved by your firm.",
  pricing: INTL_PRICING,
  hideCostTable: true,
  faqs: [
    { q: "How many road casualties did Greater Manchester record in 2025?", a: "DfT table RAS0401 records 3,353 reported road casualties in the Greater Manchester police force area in 2025, with 45 people killed and an adjusted killed or seriously injured figure of 1,042. Deaths fell from 51 in 2024." },
    { q: "Which Greater Manchester borough had the most road casualties?", a: "The Manchester city council area, with 848 reported casualties in 2025 and 281 killed or seriously injured, according to DfT table RAS0405. Bolton came next with 381, then Salford with 369." },
    { q: "Can Manchester firms advertise no win, no fee claims?", a: "Yes, if the advertising is accurate, non-intrusive and non-targeted. The SRA's high-volume consumer claims page, updated 19 November 2026, reports 7 firms closed and 107 live investigations involving 70 firms, so fee transparency and how clients are acquired are under close review." },
    { q: "Can we pay per lead for personal injury enquiries?", a: "LASPO section 56 bans referral fees for personal injury claims, and the SRA says a payment for each lead is likely to be a referral fee. We charge a management fee for ads in your own account instead." },
    { q: "Where are High Court cases heard in Manchester?", a: "GOV.UK lists the Manchester Civil and Family Justice Centre as a regional court of the Business and Property Division. The Administrative Court also has a centre in Manchester." },
    { q: "Do you have results from Manchester firms?", a: "Not yet published. Our published legal results are US campaigns, including 530 leads in 7 days for a Texas personal injury firm." },
  ],
};

export default function ManchesterLawFirmMarketingPage() {
  return <CityPage c={config} />;
}

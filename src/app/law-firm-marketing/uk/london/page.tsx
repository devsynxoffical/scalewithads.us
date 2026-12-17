import type { Metadata } from "next";
import Link from "next/link";
import { CityPage, type CityPageConfig } from "@/components/leads/CityPage";
import { pageMeta } from "@/lib/seo";
import { INTL_LINKS, INTL_PRICING, INTL_PROOF_TITLE } from "@/lib/intl";
import { countryLinks } from "@/lib/locations";

const PATH = "/law-firm-marketing/uk/london";
const A = "font-bold text-purple-700 underline underline-offset-4";
const CODE = "https://www.sra.org.uk/solicitors/standards-regulations/code-conduct-solicitors/";
const UNSOLICITED = "https://www.sra.org.uk/solicitors/guidance/unsolicited-approaches-advertising/";
const REFERRAL = "https://www.sra.org.uk/solicitors/guidance/prohibition-of-referral-fees-in-laspo-56-60/";
const TRANSPARENCY = "https://www.sra.org.uk/solicitors/standards-regulations/transparency-rules/";
const HVCC = "https://www.sra.org.uk/home/hot-topics/high-volume-consumer-claims/";
const NWNF = "https://www.sra.org.uk/consumers/choosing/no-win-no-fee/";
const RAS0402 = "https://assets.publishing.service.gov.uk/media/6a63995f2dc18ebe4c3b2bcc/ras0402.ods";
const RAS0403 = "https://assets.publishing.service.gov.uk/media/6b00343af31a4724a4765701/ras0403.ods";

export const metadata: Metadata = pageMeta({
  title: "Law Firm Marketing in London: Meta Ads for Solicitors",
  description:
    "Law firm marketing for London solicitors: Facebook and Instagram ads in your own account, planned around SRA rules, with 2025 casualty data.",
  path: PATH,
});

const config: CityPageConfig = {
  path: PATH,
  place: "London",
  placeType: "City",
  state: "England",
  crumbs: [["Law Firm Marketing", "/law-firm-marketing"], ["United Kingdom", "/law-firm-marketing/uk"], ["London", PATH]],
  h1: ["", "Law Firm Marketing", "in London"],
  intro: (
    <>
      London recorded 23,826 road casualties in 2025, including 4,012 people killed or seriously injured, according to Department for Transport final results. We help London personal injury solicitors reach people across the boroughs they serve with Facebook and Instagram ads in <strong className="text-stone-950">your own ad account</strong>, for a management fee, never per lead.
    </>
  ),
  answerQuestion: "How do London solicitors get personal injury enquiries from Facebook ads?",
  answer:
    "London firms run non-targeted Facebook and Instagram campaigns for each matter type across the boroughs they serve, send people to the firm's own enquiry form, reply fast and track each enquiry to a signed client. SRA guidance allows advertising on social media if it is non-intrusive and non-targeted, and LASPO bans referral fees in personal injury, so we charge a management fee rather than a price per lead.",
  rules: {
    source: "SRA Code of Conduct for Solicitors, RELs and RFLs",
    url: CODE,
    intro:
      "London solicitors are regulated by the Solicitors Regulation Authority, the same as the rest of England and Wales. Beyond the publicity rules on our UK page, these are the points that matter most for personal injury and other claims work in London. This is a summary, not legal advice; your firm remains responsible for compliance.",
    points: [
      { rule: "SRA Code paragraph 8.9: no targeted approaches", text: "No unsolicited approaches to members of the public other than current or former clients. Online and social media advertising is allowed if it is non-intrusive and non-targeted.", url: UNSOLICITED },
      { rule: "LASPO sections 56 to 60: referral fees", text: "Referral fees for personal injury claims are banned. The SRA says a payment for each lead, or one that varies with the number of referrals, is likely to be a referral fee.", url: REFERRAL },
      { rule: "SRA Code paragraph 8.7: pricing information", text: "Clients must get the best possible information about how their matter will be priced, both at the start and as it goes on, including the likely overall cost.", url: CODE },
      { rule: "SRA Transparency Rules 1 and 2", text: "Published prices are required only for listed services, and personal injury is not one of them. Every firm must still publish its complaints procedure.", url: TRANSPARENCY },
      { rule: "SRA high-volume consumer claims", text: "On its page updated 19 November 2026, the SRA reports 7 firms closed and 107 live investigations involving 70 firms, with concerns including client acquisition, referral arrangements and fee transparency.", url: HVCC },
      { rule: "No win, no fee cooling-off", text: "The SRA's consumer guide says the cooling-off period on a no win, no fee agreement is usually 14 days, and clients may be charged to cancel after it.", url: NWNF },
    ],
    note: "Every ad and landing page is approved by your firm before launch. We do not buy or sell enquiries, and we do not message people directly.",
  },
  market: {
    intro: (
      <>
        Department for Transport final results for 2025, published on 30 July 2026, show where London&apos;s road injuries happen and who is hurt. These are casualties reported to the police, so they do not capture every injury that leads to a claim.
      </>
    ),
    facts: [
      { label: "Road casualties, London region, 2025", value: "23,826", source: "DfT table RAS0402", url: RAS0402 },
      { label: "Killed or seriously injured, London, 2025", value: "4,012", source: "DfT table RAS0402", url: RAS0402 },
      { label: "People killed on London roads, 2025", value: "96", source: "DfT table RAS0402", url: RAS0402 },
      { label: "Pedal cyclist casualties, London, 2025", value: "5,673", source: "DfT table RAS0402", url: RAS0402 },
      { label: "Pedestrian casualties, London, 2025", value: "4,704", source: "DfT table RAS0402", url: RAS0402 },
      { label: "Westminster, the highest of 33 local authorities", value: "1,269", source: "DfT table RAS0403", url: RAS0403 },
    ],
    outro: (
      <>
        Tower Hamlets (1,088) and Croydon (1,064) followed Westminster. Cyclist casualties made up almost a quarter of the London total, and 1,200 cyclists were killed or seriously injured, so cycling and pedestrian matters are worth running as their own campaigns.
      </>
    ),
  },
  caseTitle: ["What we set up for", "London firms"],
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
    "We have not published results from London firms yet. These are US campaigns: 530 leads in 7 days for a Texas personal injury firm, 76 MVA leads in 5 days and 203 MVA leads in 21 days. Past results do not guarantee future results.",
  approach: {
    title: "How we run campaigns for London firms",
    paras: [
      "London is not one market. A firm in Croydon and a firm in the City take different matters from different boroughs, so we set campaign areas to the boroughs your firm actually serves, and split road traffic, cycling and pedestrian matters into their own campaigns.",
      "Ads go to broad audiences, never as direct messages to named people. Charges and no win, no fee terms are stated accurately, your landing pages show your SRA number and digital badge, and our fee is a management fee for the marketing, not a payment per enquiry.",
      <>Enquiries are screened, followed up fast and tracked to signed clients. Read the rules for the rest of the country on our <Link href="/law-firm-marketing/uk" className={A}>UK law firm marketing</Link> page.</>,
    ],
  },
  nearby: {
    title: "London boroughs we cover",
    intro: "Campaigns can cover all of Greater London or the boroughs where your firm takes matters, including:",
    places: ["Westminster", "Camden", "Islington", "Hackney", "Tower Hamlets", "Southwark", "Lambeth", "Croydon", "Barnet", "Ealing", "Enfield", "Newham"],
  },
  links: [
    { label: "Law firm marketing in the UK", href: "/law-firm-marketing/uk" },
    { label: "Manchester law firm marketing", href: "/law-firm-marketing/uk/manchester" },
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
    { q: "How many people were hurt on London's roads in 2025?", a: "DfT final results for 2025 record 23,826 reported road casualties in the London region, including 96 people killed and 4,012 killed or seriously injured. Pedal cyclists accounted for 5,673 casualties and pedestrians for 4,704." },
    { q: "Which London borough had the most road casualties?", a: "Westminster recorded 1,269 reported road casualties in 2025, the highest of London's 33 local authorities in DfT table RAS0403. Tower Hamlets (1,088) and Croydon (1,064) came next." },
    { q: "Do London firms have to publish prices for personal injury work?", a: "Not under the SRA Transparency Rules, which require published prices only for listed services such as residential conveyancing and uncontested probate. Every firm must still publish its complaints procedure, and paragraph 8.7 of the Code requires the best possible pricing information for each client." },
    { q: "Can London solicitors advertise on Facebook?", a: "Yes, if the advertising is non-intrusive and non-targeted. Paragraph 8.9 of the SRA Code bans unsolicited approaches to members of the public other than current or former clients." },
    { q: "Where are London's main civil courts?", a: "GOV.UK lists the Royal Courts of Justice on the Strand, WC2A 2LL, which also hosts the County Court at Central London, and the Rolls Building on Fetter Lane, EC4A 1NL, where most Business and Property Division cases are heard." },
    { q: "Do you have results from London firms?", a: "Not yet published. Our published legal results are US campaigns, including 530 leads in 7 days for a Texas personal injury firm." },
  ],
};

export default function LondonLawFirmMarketingPage() {
  return <CityPage c={config} />;
}

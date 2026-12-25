import type { Metadata } from "next";
import Link from "next/link";
import { CityPage, type CityPageConfig } from "@/components/leads/CityPage";
import { pageMeta } from "@/lib/seo";
import { INTL_PRICING, INTL_PROOF_TITLE, INTL_SIBLINGS } from "@/lib/intl";

const PATH = "/law-firm-marketing/uk";
const A = "font-bold text-purple-700 underline underline-offset-4";
const CODE = "https://www.sra.org.uk/solicitors/standards-regulations/code-conduct-solicitors/";
const UNSOLICITED = "https://www.sra.org.uk/solicitors/guidance/unsolicited-approaches-advertising/";
const WARNING = "https://www.sra.org.uk/solicitors/guidance/marketing-public/";
const CAP = "https://www.gov.uk/marketing-advertising-law/advertising-codes-of-practice";
const REFERRAL = "https://www.sra.org.uk/solicitors/guidance/prohibition-of-referral-fees-in-laspo-56-60/";
const BADGE = "https://www.sra.org.uk/solicitors/standards-regulations/transparency-rules/";
const POP = "https://www.sra.org.uk/sra/research-publications/regulated-community-statistics/data/population_solicitors/";
const DFT = "https://www.gov.uk/government/statistics/reported-road-casualties-great-britain-annual-report-2024/reported-road-casualties-great-britain-annual-report-2024";
const OIC = "https://www.officialinjuryclaim.org.uk/media/32mhbxbj/oic-july-september-2026-data-publication.pdf";

export const metadata: Metadata = pageMeta({
  title: "Law Firm Marketing in the UK: Solicitor Advertising Within SRA Rules",
  description:
    "Law firm marketing in the UK: Facebook and Instagram ads in your own ad account, planned around SRA rules, the referral fee ban and the CAP Code.",
  path: PATH,
});

const config: CityPageConfig = {
  path: PATH,
  place: "the UK",
  placeType: "Country",
  crumbs: [["Law Firm Marketing", "/law-firm-marketing"], ["United Kingdom", PATH]],
  h1: ["", "Law Firm Marketing", "in the UK"],
  intro: (
    <>
      Solicitors in England and Wales can advertise on social media, but they cannot target individuals directly, and personal injury firms cannot pay for referrals. We run Facebook and Instagram campaigns for UK firms in <strong className="text-stone-950">your own ad account</strong>, for a management fee, never per lead.
    </>
  ),
  answerQuestion: "Can UK solicitors advertise on Facebook and Instagram?",
  answer:
    "Yes. SRA guidance says firms may advertise online or on a social media platform if the advertising is non-intrusive and non-targeted, while paragraph 8.9 of the SRA Code of Conduct bans unsolicited approaches to individuals. For personal injury work, LASPO section 56 bans referral fees, and the SRA says paying for each lead is likely to suggest a referral fee. That is why we charge a management fee for ads in your own account, not a price per lead.",
  rules: {
    source: "SRA Code of Conduct for Solicitors, RELs and RFLs",
    url: CODE,
    intro:
      "Solicitors in England and Wales are regulated by the Solicitors Regulation Authority (SRA), and their ads also fall under the CAP Code enforced by the ASA. These are the points every UK campaign we plan is built around. This is a summary, not legal advice; your firm remains responsible for compliance.",
    points: [
      { rule: "SRA Code paragraph 8.8: accurate publicity", text: "Any publicity about your practice must be accurate and not misleading, including publicity about your charges.", url: CODE },
      { rule: "SRA Code paragraph 8.9: unsolicited approaches", text: "You must not make unsolicited approaches to members of the public, except current or former clients. Advertising online or on social media is allowed if it is non-intrusive and non-targeted.", url: UNSOLICITED },
      { rule: "SRA warning notice, December 2024", text: "The SRA targets cold calling, door knocking and directly targeted online messaging. Firms must make sure introducers and lead generators follow the rules and be clear about the risks of no win, no fee.", url: WARNING },
      { rule: "LASPO sections 56 to 60: referral fee ban", text: "Paying or receiving referral fees for personal injury claims is banned. The SRA says a payment for each lead, or one that varies with the number of referrals, is likely to be a payment for referrals rather than for marketing.", url: REFERRAL },
      { rule: "SRA Transparency Rule 4.1: digital badge", text: "An authorised firm must display its SRA number and the SRA digital badge in a prominent place on its website, mandatory since 25 November 2019.", url: BADGE },
      { rule: "CAP Code: online ads", text: "The CAP non-broadcast code covers print and online advertising, sales promotion and direct marketing, and the Advertising Standards Authority enforces it.", url: CAP },
    ],
    note: "The SRA regulates solicitors in England and Wales. Scotland and Northern Ireland have their own law societies and rules, so campaigns there are planned around those rules. Every ad and landing page is approved by your firm before launch.",
  },
  market: {
    intro: (
      <>
        SRA, Department for Transport and Official Injury Claim figures show the size of the profession and of the road injury claims market.
      </>
    ),
    facts: [
      { label: "Practising solicitors in England and Wales, November 2026", value: "180,791", source: "SRA, population of solicitors", url: POP },
      { label: "Killed or seriously injured on GB roads, 2024", value: "29,467", source: "DfT, reported road casualties GB 2024", url: DFT },
      { label: "Road casualties of all severities, GB 2024", value: "128,272", source: "DfT, reported road casualties GB 2024", url: DFT },
      { label: "Road deaths in Great Britain, 2024", value: "1,602", source: "DfT, reported road casualties GB 2024", url: DFT },
      { label: "Claims through the OIC portal since 31 May 2021", value: "1,381,846", source: "Official Injury Claim, July to September 2026", url: OIC },
      { label: "OIC claims, July to September 2026", value: "57,738", source: "Official Injury Claim, July to September 2026", url: OIC },
    ],
    outro: (
      <>
        Since the whiplash reforms of 31 May 2021, the small claims limit for road traffic injury claims is £5,000, and 87.0% of OIC claims in July to September 2026 had a representative. In personal injury, the success fee under a conditional fee agreement is capped at 25% of general damages and past losses at first instance.
      </>
    ),
  },
  caseTitle: ["What we set up for", "UK firms"],
  caseIntro: (
    <>
      The same system we run for US firms, adapted to SRA rules: ads to a broad audience, never targeted at named individuals, with enquiries coming to your firm through your own form. See <Link href="/personal-injury-marketing" className={A}>personal injury marketing</Link>.
    </>
  ),
  caseTypes: [
    { title: "Facebook and Instagram ads", text: "Non-targeted campaigns in your firm's own ad account.", href: "/facebook-ads-for-lawyers" },
    { title: "Screening and intake", text: "Questions on what happened and when, then fast follow-up.", href: "/legal-intake" },
    { title: "Tracking to signed clients", text: "Each signed client tied back to the ad that produced it.", href: "/tracking-and-attribution" },
    { title: "Personal injury campaigns", text: "Road traffic and other injury matters as separate campaigns.", href: "/personal-injury-lead-generation" },
  ],
  proofTitle: INTL_PROOF_TITLE,
  proofIntro:
    "We have not published results from UK firms yet. These are US campaigns: 530 leads in 7 days for a Texas personal injury firm, 76 MVA leads in 5 days and 203 MVA leads in 21 days. Past results do not guarantee future results.",
  approach: {
    title: "How we run campaigns for UK firms",
    paras: [
      "Advertising for solicitors usually means two paid channels. Search ads reach people already looking for a solicitor. Paid social on Facebook and Instagram reaches a broad audience before they search, as long as it stays non-intrusive and non-targeted at individuals. Both send people to your own form, and both are judged on signed clients.",
      "Ads go to broad audiences on Facebook and Instagram, never as direct messages to individuals, and people contact your firm through your own form. Charges and no win, no fee terms are stated accurately, and your landing pages show your SRA number and digital badge.",
      "Campaigns run in your own Meta ad account. Our fee is a management fee for the marketing, not a payment per lead or per claim, so it is not tied to the number of referrals.",
      <>Enquiries are screened, followed up fast and tracked to signed clients. Read about <Link href="/legal-intake" className={A}>legal intake</Link> and <Link href="/tracking-and-attribution" className={A}>tracking and attribution</Link>.</>,
    ],
  },
  nearby: {
    title: "UK markets we cover",
    intro: "Campaigns can cover England and Wales or focus on the cities where your firm takes cases, including:",
    places: ["London", "Manchester", "Birmingham", "Leeds", "Liverpool", "Bristol", "Sheffield", "Newcastle upon Tyne", "Nottingham", "Cardiff", "Glasgow", "Edinburgh", "Belfast"],
  },
  links: [
    { label: "Law firm marketing (US)", href: "/law-firm-marketing" },
    { label: "All law firm pages", href: "/law-firms" },
    { label: "Facebook ads for lawyers", href: "/facebook-ads-for-lawyers" },
    { label: "Personal injury marketing", href: "/personal-injury-marketing" },
    { label: "Pay per lead explained", href: "/pay-per-lead-for-attorneys" },
    { label: "Legal intake", href: "/legal-intake" },
    { label: "London law firm marketing", href: "/law-firm-marketing/uk/london" },
    { label: "Manchester law firm marketing", href: "/law-firm-marketing/uk/manchester" },
  ],
  siblings: INTL_SIBLINGS,
  regulator: "the SRA",
  formNote: "Every campaign is planned around SRA publicity rules and the CAP Code, and approved by your firm.",
  pricing: INTL_PRICING,
  hideCostTable: true,
  faqs: [
    { q: "Can solicitors advertise on Facebook and Instagram?", a: "Yes. SRA guidance says firms may advertise online or on a social media platform if the advertising is non-intrusive and non-targeted. Directly targeting individuals breaches paragraph 8.9 of the SRA Code." },
    { q: "Why a management fee instead of a price per lead?", a: "For personal injury work, the SRA says paying for each lead is likely to suggest a referral fee, which LASPO section 56 bans. We charge a management fee for ads in your own account instead." },
    { q: "What must law firm ads say?", a: "Under paragraph 8.8 of the SRA Code, publicity must be accurate and not misleading, including about charges. The CAP non-broadcast code, enforced by the ASA, also covers online ads." },
    { q: "Do our landing pages need the SRA badge?", a: "Firms must show their SRA number and the SRA digital badge prominently on their website under Transparency Rule 4.1, mandatory since 25 November 2019." },
    { q: "What did the SRA's December 2024 warning notice cover?", a: "Cold calling, door knocking, directly targeted online messaging, oversight of third-party lead generators, and making the risks of no win, no fee clear." },
    { q: "Is paid social advertising allowed for solicitors?", a: "Yes, within SRA guidance. Paid social ads on Facebook and Instagram are allowed when they are non-intrusive and non-targeted, publicity is accurate and not misleading, and people choose to contact the firm themselves through its own form." },
    { q: "Do you have results from UK firms?", a: "Not yet published. Our published legal results are US campaigns, including 530 leads in 7 days for a Texas personal injury firm." },
  ],
};

export default function UkLawFirmMarketingPage() {
  return <CityPage c={config} />;
}

import type { Metadata } from "next";
import Link from "next/link";
import { CityPage, type CityPageConfig } from "@/components/leads/CityPage";
import { pageMeta } from "@/lib/seo";
import { INTL_PRICING, INTL_PROOF_TITLE, INTL_SIBLINGS } from "@/lib/intl";

const PATH = "/law-firm-marketing/uae";
const A = "font-bold text-purple-700 underline underline-offset-4";
const MEDIA = "https://u.ae/en/media/media-in-the-uae/media-regulation";
const DIFC_CODE = "https://www.difccourts.ae/media/vyabmbxv/difc_courts_order_no_2_of_2025.pdf";
const DIFC = "https://www.difccourts.ae/";
const JUDICIARY = "https://u.ae/en/about-the-uae/the-uae-government/the-federal-judiciary";
const DUBAI = "https://u.ae/en/about-the-uae/the-seven-emirates/dubai";
const ABU_DHABI = "https://u.ae/en/about-the-uae/the-seven-emirates/abu-dhabi";
const EMIRATES = "https://u.ae/en/about-the-uae/the-seven-emirates";
const LAWYERS = "https://u.ae/en/information-and-services/justice-safety-and-the-law/Justice/promoting-the-competency-of-the-judicial-system-in-the-uae";

export const metadata: Metadata = pageMeta({
  title: "Law Firm Marketing in the UAE and Dubai: Meta Ads for Law Firms",
  description:
    "Law firm marketing in the UAE and Dubai: Facebook and Instagram ads in your own ad account, built around UAE media content standards and approved by your firm before launch.",
  path: PATH,
});

const config: CityPageConfig = {
  path: PATH,
  place: "the UAE",
  placeType: "Country",
  crumbs: [["Law Firm Marketing", "/law-firm-marketing"], ["UAE", PATH]],
  h1: ["", "Law Firm Marketing", "in the UAE"],
  intro: (
    <>
      We run Facebook and Instagram campaigns for law firms in Dubai, Abu Dhabi and the other emirates, in <strong className="text-stone-950">your own ad account</strong>, for a management fee, never per lead. Your firm confirms with its own regulator what it may publish, and approves every ad before launch.
    </>
  ),
  answerQuestion: "Can law firms in the UAE advertise on Facebook and Instagram?",
  answer:
    "Media content in the UAE must meet the national media content standards under Federal Decree-Law No. 55 of 2023, including not publishing false or misleading content, and TDRA monitors online advertising. The rules for lawyers differ between the federal courts, Dubai, Abu Dhabi, Ras Al Khaimah and the DIFC, so each firm checks its own conduct rules before we launch anything.",
  rules: {
    source: "UAE media regulation (u.ae)",
    url: MEDIA,
    intro:
      "These are the published points we plan UAE campaigns around. They are not a full statement of the rules for lawyers. Your firm's own conduct rules decide what it may advertise, so your firm checks them, and approves every ad and landing page. This is not legal advice.",
    points: [
      { rule: "Federal Decree-Law No. 55 of 2023 on Media Regulation", text: "Media content must follow national content standards, including not publishing or circulating rumours, false and misleading news. Breaches can lead to fines or cancellation of a media licence or permit.", url: MEDIA },
      { rule: "TDRA online advertising monitoring", text: "TDRA monitors online advertising, including ads for specialised products and services, and users can report unauthorised or non-compliant ads on the A'men platform.", url: MEDIA },
      { rule: "DIFC Courts Order No. 2 of 2025: honesty", text: "The DIFC Courts' mandatory code of conduct bars practitioners from conduct involving dishonesty, fraud, deceit or deliberate misrepresentation.", url: DIFC_CODE },
      { rule: "DIFC Courts Order No. 2 of 2025: client instructions", text: "Practitioners act at the direct request of the client or the client's clearly authorised agent, and must tell the client in writing before taking a referral fee from a third party funder.", url: DIFC_CODE },
      { rule: "DIFC Courts Order No. 2 of 2025: press statements", text: "Practitioners must not publish anything calculated to interfere with a fair trial of a case that has not been concluded.", url: DIFC_CODE },
    ],
    note: "Lawyers practising onshore are also subject to the federal law on the legal profession and its executive regulations, and to local rules in Dubai, Abu Dhabi and Ras Al Khaimah. We do not summarise those here; your firm confirms what they allow before any campaign goes live.",
  },
  market: {
    intro: (
      <>
        Official UAE government figures on the population of the largest emirates and the number of Emirati lawyers.
      </>
    ),
    facts: [
      { label: "Dubai population, current estimate", value: "3,759,864", source: "u.ae, Dubai", url: DUBAI },
      { label: "Abu Dhabi population, 2024 census", value: "4,135,985", source: "u.ae, Abu Dhabi", url: ABU_DHABI },
      { label: "Sharjah population, 2022", value: "1.8 million", source: "u.ae, the seven emirates", url: EMIRATES },
      { label: "Emirati lawyers registered with the Ministry of Justice, 2025", value: "1,714", source: "u.ae, competency of the judicial system", url: LAWYERS },
      { label: "Emirates with their own judicial departments", value: "3", source: "u.ae, the federal judiciary", url: JUDICIARY },
      { label: "Year the DIFC Courts were established", value: "2004", source: "DIFC Courts", url: DIFC },
    ],
    outro: (
      <>
        Abu Dhabi, Dubai and Ras Al Khaimah run their own judicial departments, while Sharjah, Ajman, Fujairah and Umm Al Quwain follow the federal system. The DIFC Courts are Dubai&apos;s English-language common law courts, alongside the UAE&apos;s Arabic-language civil law system. Arabic is the official language of the UAE.
      </>
    ),
  },
  caseTitle: ["What we set up for", "UAE firms"],
  caseIntro: (
    <>
      The same system we run for US firms: ads in your own account, enquiries through your own form, fast follow-up and reporting on clients signed. Your firm chooses the practice areas, and every ad is checked against your own rules first. See <Link href="/legal-lead-generation" className={A}>legal lead generation</Link>.
    </>
  ),
  caseTypes: [
    { title: "Facebook and Instagram ads", text: "Campaigns in your firm's own Meta ad account.", href: "/facebook-ads-for-lawyers" },
    { title: "Screening and intake", text: "Questions that sort enquiries by matter type, then fast follow-up.", href: "/legal-intake" },
    { title: "Tracking to signed clients", text: "Each signed client tied back to the ad that produced it.", href: "/tracking-and-attribution" },
    { title: "Practice areas you choose", text: "Each practice area runs as its own campaign.", href: "/legal-lead-generation" },
  ],
  proofTitle: INTL_PROOF_TITLE,
  proofIntro:
    "We have not published results from UAE firms. These are US personal injury campaigns: 530 leads in 7 days for a Texas firm, 76 MVA leads in 5 days and 203 MVA leads in 21 days. They do not predict results in the UAE, and past results do not guarantee future results.",
  approach: {
    title: "How we run campaigns for UAE firms",
    paras: [
      "Before launch, your firm confirms which rules apply to it (federal, Dubai, Abu Dhabi, Ras Al Khaimah or DIFC) and what it may publish. Ads stay factual, with no false or misleading claims, and nothing is published about cases that are still running.",
      "Campaigns run in your own Meta ad account. Our fee is a management fee for the marketing, not a payment per lead or per client.",
      <>Enquiries are screened, followed up fast and tracked to signed clients. Read about <Link href="/legal-intake" className={A}>legal intake</Link> and <Link href="/tracking-and-attribution" className={A}>tracking and attribution</Link>.</>,
    ],
  },
  nearby: {
    title: "UAE markets we cover",
    intro: "Campaigns can cover the whole country or focus on the emirates where your firm works, including:",
    places: ["Dubai", "Abu Dhabi", "Al Ain", "Sharjah", "Ajman", "Ras Al Khaimah", "Fujairah", "Umm Al Quwain"],
  },
  links: [
    { label: "Law firm marketing (US)", href: "/law-firm-marketing" },
    { label: "All law firm pages", href: "/law-firms" },
    { label: "Facebook ads for lawyers", href: "/facebook-ads-for-lawyers" },
    { label: "Legal lead generation", href: "/legal-lead-generation" },
    { label: "Legal intake", href: "/legal-intake" },
    { label: "Tracking and attribution", href: "/tracking-and-attribution" },
  ],
  siblings: INTL_SIBLINGS,
  regulator: "your regulator",
  formNote: "Every campaign follows UAE media content standards and is approved by your firm against its own conduct rules.",
  pricing: INTL_PRICING,
  hideCostTable: true,
  faqs: [
    { q: "Can law firms in Dubai advertise on Facebook and Instagram?", a: "Media content in the UAE must follow the national standards under Federal Decree-Law No. 55 of 2023, including no false or misleading content. The rules for lawyers differ by court system, so each firm checks its own conduct rules before launch." },
    { q: "Who monitors online ads in the UAE?", a: "TDRA monitors online advertising, including ads for specialised services. Users can report unauthorised or non-compliant ads on the A'men platform." },
    { q: "Which emirates have their own courts?", a: "Abu Dhabi, Dubai and Ras Al Khaimah run their own judicial departments. Sharjah, Ajman, Fujairah and Umm Al Quwain follow the federal system." },
    { q: "What are the DIFC Courts?", a: "The DIFC Courts, established in 2004, are Dubai's English-language common law courts, alongside the UAE's Arabic-language civil law system." },
    { q: "Can lawyers talk about running cases in ads?", a: "Under the DIFC Courts' code of conduct, practitioners must not publish anything calculated to interfere with a fair trial of a case that has not been concluded. Our ads do not discuss running cases." },
    { q: "Do you have results from UAE firms?", a: "Not yet published. Our published legal results are US campaigns, including 530 leads in 7 days for a Texas personal injury firm." },
  ],
};

export default function UaeLawFirmMarketingPage() {
  return <CityPage c={config} />;
}

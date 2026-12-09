import type { Metadata } from "next";
import Link from "next/link";
import { CityPage, type CityPageConfig } from "@/components/leads/CityPage";
import { pageMeta } from "@/lib/seo";
import { INTL_PRICING, INTL_PROOF_TITLE, INTL_SIBLINGS } from "@/lib/intl";

const PATH = "/law-firm-marketing/australia";
const A = "font-bold text-purple-700 underline underline-offset-4";
const NSW_ADS = "https://www.lawsociety.com.au/practising-law-in-NSW/ethics-and-compliance/regulatory-compliance/advertising-legal-services";
const QLD_PIPA = "https://www.legislation.qld.gov.au/view/whole/html/inforce/current/act-2002-024";
const QLS_PI = "https://www.qls.com.au/practising-law-in-qld/ethics/australian-solicitors-conduct-rules/rules-resources/what-are-the-rules-about-advertising-for-personal-injury-work";
const QLS_GENERAL = "https://www.qls.com.au/practising-law-in-qld/ethics/australian-solicitors-conduct-rules/rules-resources/what-are-the-rules-about-solicitors-advertising-generally";
const QLS_NWNF = "https://www.qls.com.au/practising-law-in-qld/ethics/australian-solicitors-conduct-rules/rules-resources/can-i-advertise-no-win-no-fee";
const PROFILE = "https://www.lawsociety.com.au/sites/default/files/2025-06/2024%20National%20Profile%20of%20Solicitors%20-%20Final.pdf";
const NSW_STATS = "https://www.lawsociety.com.au/sites/default/files/2026-07/202606%20Practising%20Solicitor%20Statistics%20-%20Jun%202026.pdf";

export const metadata: Metadata = pageMeta({
  title: "Law Firm Marketing in Australia: Meta Ads Within State Rules",
  description:
    "Law firm marketing in Australia: Facebook and Instagram ads in your own ad account, planned around Rule 36, the Australian Consumer Law and Queensland's PI advertising limits.",
  path: PATH,
});

const config: CityPageConfig = {
  path: PATH,
  place: "Australia",
  placeType: "Country",
  crumbs: [["Law Firm Marketing", "/law-firm-marketing"], ["Australia", PATH]],
  h1: ["", "Law Firm Marketing", "in Australia"],
  intro: (
    <>
      What an Australian law firm can say in an ad depends on the state. NSW dropped its old personal injury advertising ban, while Queensland still limits personal injury ads to the basics. We run Facebook and Instagram campaigns for Australian firms in <strong className="text-stone-950">your own ad account</strong>, planned state by state.
    </>
  ),
  answerQuestion: "Can Australian law firms advertise on Facebook and Instagram?",
  answer:
    "Yes. Under Australian Solicitors' Conduct Rule 36, advertising must not be false, misleading, deceptive, offensive or prohibited by law, and the Australian Consumer Law also applies. The big exception is personal injury in Queensland: the Personal Injuries Proceedings Act 2002 limits personal injury ads to the name and contact details of the practice and its area of practice, so we plan Queensland campaigns very differently from NSW or Victoria.",
  rules: {
    source: "Law Society of NSW, advertising legal services",
    url: NSW_ADS,
    intro:
      "NSW and Victoria share the Legal Profession Uniform Law, in force since 1 July 2015. Queensland has its own legislation. These are the points every Australian campaign we plan is built around. This is a summary, not legal advice; your firm remains responsible for compliance.",
    points: [
      { rule: "Australian Solicitors' Conduct Rule 36", text: "Advertising, marketing or promotion must not be false, misleading or deceptive, offensive, or prohibited by law. \"Accredited specialist\" may be used only by solicitors accredited by the relevant professional body.", url: NSW_ADS },
      { rule: "NSW: personal injury advertising", text: "The Uniform Law does not include the personal injury advertising ban that existed under the repealed Legal Profession Regulation 2005.", url: NSW_ADS },
      { rule: "NSW: work injury advertising", text: "The Workers Compensation Regulation 2016 does not include the work injury advertising ban in the repealed 2010 Regulation.", url: NSW_ADS },
      { rule: "Queensland PIPA, sections 62 to 69", text: "Personal injury ads are limited to the name and contact details of the practitioner or practice and its area of practice, by an allowable publication method. The maximum penalty is 300 penalty units. The firm's own website may explain negligence law, legal rights and the conditions on which it acts.", url: QLD_PIPA },
      { rule: "QLS guidance on Queensland PI ads", text: "Queensland Law Society notes that personal injury ads may not use pictures or self-promotional statements, and may not run on radio, TV, cinema or recorded phone messages.", url: QLS_PI },
      { rule: "Australian Consumer Law, sections 18, 29 and 34", text: "The bans on misleading or deceptive conduct and false or misleading representations about services apply to legal services as well.", url: QLS_GENERAL },
    ],
    note: "\"No win no fee\" used without clear qualification is likely to be misleading, according to Queensland Law Society, and in Queensland it cannot appear in personal injury ads except on the firm's own website. Every ad and landing page is approved by your firm before launch.",
  },
  market: {
    intro: (
      <>
        The Law Society of NSW&apos;s National Profile of Solicitors shows how the profession is spread across the states, and how many small practices compete for clients.
      </>
    ),
    facts: [
      { label: "Practising solicitors in Australia, October 2024", value: "97,500", source: "Law Society of NSW, 2024 National Profile of Solicitors", url: PROFILE },
      { label: "Solicitors in NSW, 2024", value: "41,304", source: "Law Society of NSW, 2024 National Profile of Solicitors", url: PROFILE },
      { label: "Solicitors in Victoria, 2024", value: "24,301", source: "Law Society of NSW, 2024 National Profile of Solicitors", url: PROFILE },
      { label: "Solicitors in Queensland, 2024", value: "15,158", source: "Law Society of NSW, 2024 National Profile of Solicitors", url: PROFILE },
      { label: "Private law practices, October 2024 (excluding the ACT)", value: "16,793", source: "Law Society of NSW, 2024 National Profile of Solicitors", url: PROFILE },
      { label: "NSW practising certificates, 30 June 2026", value: "45,208", source: "Law Society of NSW, Practising Solicitor Statistics, June 2026", url: NSW_STATS },
    ],
    outro: (
      <>
        78% of private law practices were sole practices in 2024. Other states: Western Australia 7,698 solicitors, South Australia 4,270, the ACT 3,198, Tasmania 909 and the Northern Territory 662.
      </>
    ),
  },
  caseTitle: ["What we set up for", "Australian firms"],
  caseIntro: (
    <>
      The same system we run for US firms, adapted to your state. Outside Queensland, personal injury and work injury campaigns run by case type; in Queensland we focus personal injury work on your website and other practice areas on Meta. See <Link href="/personal-injury-marketing" className={A}>personal injury marketing</Link>.
    </>
  ),
  caseTypes: [
    { title: "Facebook and Instagram ads", text: "Campaigns in your firm's own ad account, approved by your firm.", href: "/facebook-ads-for-lawyers" },
    { title: "Screening and intake", text: "Questions on what happened and when, then fast follow-up.", href: "/legal-intake" },
    { title: "Tracking to signed clients", text: "Each signed client tied back to the ad that produced it.", href: "/tracking-and-attribution" },
    { title: "Personal injury campaigns", text: "Motor vehicle and work injury matters where state rules allow.", href: "/personal-injury-lead-generation" },
  ],
  proofTitle: INTL_PROOF_TITLE,
  proofIntro:
    "We have not published results from Australian firms yet. These are US campaigns: 530 leads in 7 days for a Texas personal injury firm, 76 MVA leads in 5 days and 203 MVA leads in 21 days. Past results do not guarantee future results.",
  approach: {
    title: "How we run campaigns for Australian firms",
    paras: [
      "We start with the states you practise in and the matters you want more of. Ads must not mislead, so any fee terms such as no win no fee are qualified clearly. We only use \"accredited specialist\" where you hold the accreditation.",
      "For Queensland personal injury work, ads stay within name, contact details and area of practice, and the detail lives on your own website, which the Act allows. Campaigns run in your own Meta ad account for a flat management fee.",
      <>Enquiries are screened, followed up fast and tracked to signed clients. Read about <Link href="/legal-intake" className={A}>legal intake</Link> and <Link href="/tracking-and-attribution" className={A}>tracking and attribution</Link>.</>,
    ],
  },
  nearby: {
    title: "Australian markets we cover",
    intro: "Campaigns can cover one state or focus on the cities where your firm takes matters, including:",
    places: ["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide", "Gold Coast", "Canberra", "Newcastle", "Hobart", "Darwin"],
  },
  links: [
    { label: "Law firm marketing (US)", href: "/law-firm-marketing" },
    { label: "All law firm pages", href: "/law-firms" },
    { label: "Facebook ads for lawyers", href: "/facebook-ads-for-lawyers" },
    { label: "Personal injury marketing", href: "/personal-injury-marketing" },
    { label: "Legal intake", href: "/legal-intake" },
    { label: "Cost per case calculator", href: "/cost-per-signed-case-calculator" },
  ],
  siblings: INTL_SIBLINGS,
  regulator: "your state's rules",
  formNote: "Advertising rules differ by state. Every campaign is planned around your state's rules and approved by your firm.",
  pricing: INTL_PRICING,
  hideCostTable: true,
  faqs: [
    { q: "Can law firms run Facebook and Instagram ads in Australia?", a: "Yes. Under Australian Solicitors' Conduct Rule 36, ads must not be false, misleading, deceptive, offensive or prohibited by law." },
    { q: "Can NSW firms advertise personal injury or workers compensation services?", a: "The Law Society of NSW says neither the Uniform Law nor the Workers Compensation Regulation 2016 contains the old advertising bans." },
    { q: "Can Queensland firms run personal injury ads on social media?", a: "The Personal Injuries Proceedings Act 2002 limits personal injury ads to name, contact details and area of practice, by allowable methods, with a maximum penalty of 300 penalty units. Fuller detail is allowed on the firm's own website." },
    { q: "Can we say no win no fee in an ad?", a: "Queensland Law Society says the phrase is likely to be misleading without clear qualification, and in Queensland it cannot appear in personal injury ads except on the firm's own website." },
    { q: "What is a conditional costs agreement?", a: "Under section 181 of the Uniform Law, fees are payable only on a successful outcome, and an uplift fee may be added except where it is precluded or limited." },
    { q: "Do you have results from Australian firms?", a: "Not yet published. Our published legal results are US campaigns, including 530 leads in 7 days for a Texas personal injury firm." },
  ],
};

export default function AustraliaLawFirmMarketingPage() {
  return <CityPage c={config} />;
}

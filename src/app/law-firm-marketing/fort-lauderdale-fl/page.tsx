import type { Metadata } from "next";
import Link from "next/link";
import { CityPage, type CityPageConfig } from "@/components/leads/CityPage";
import { pageMeta } from "@/lib/seo";

const PATH = "/law-firm-marketing/fort-lauderdale-fl";
const A = "font-bold text-purple-700 underline underline-offset-4";
const FAQ = "https://www.floridabar.org/ethics/etad/faqexpand/";
const MAIL = "https://www.floridabar.org/ethics/etad/checklist-direct-mail/";
const CHECKLIST = "https://www.floridabar.org/ethics/etad/quick-reference-checklist-print-internet-sponsored-social-media-not-targeted-tv-radio-ads/";
const ETAD = "https://www.floridabar.org/ethics/etad/";
const CRASH = "https://www.flhsmv.gov/pdf/crashreports/2024-Crash-Report.pdf";

export const metadata: Metadata = pageMeta({
  title: "Law Firm Marketing in Fort Lauderdale, FL | Scale With Ads",
  description:
    "Law firm marketing for Fort Lauderdale personal injury firms: Meta ads in English and Spanish, Florida Bar compliant creative, screened leads and fast intake across Broward County.",
  path: PATH,
});

const config: CityPageConfig = {
  path: PATH,
  place: "Fort Lauderdale",
  placeType: "City",
  state: "Florida",
  crumbs: [["Law Firm Marketing", "/law-firm-marketing"], ["Florida", "/law-firm-marketing/florida"], ["Fort Lauderdale", PATH]],
  h1: ["", "Law Firm Marketing", "in Fort Lauderdale"],
  intro: (
    <>
      Broward County recorded 38,338 crashes and 23,115 injuries in 2024, according to the state&apos;s crash report. We help Fort Lauderdale personal injury firms reach injured people with Facebook and Instagram ads in <strong className="text-stone-950">your own ad account</strong>, written and filed to Florida Bar rules, in English and Spanish where your intake can serve both.
    </>
  ),
  answerQuestion: "How do Fort Lauderdale personal injury firms get cases from Facebook ads?",
  answer:
    "Fort Lauderdale firms run a separate Meta ads campaign for each case type across Broward County, open every targeted social ad with the word \"advertisement\", file sponsored posts with The Florida Bar, screen every inquiry and call back within minutes. Our published national campaigns ran at $17.13 to $26.93 per lead.",
  rules: {
    source: "The Florida Bar, ethics and advertising guidance",
    url: ETAD,
    intro:
      "Fort Lauderdale firms follow the same Florida Bar advertising rules as the rest of the state. These are the points that shape the creative itself: what an ad says, who appears in it and how it is labelled. This is a summary, not legal advice.",
    points: [
      { rule: "First word: \"advertisement\"", text: "Under Rule 4-7.18(b)(2)(B), a targeted social media ad or text message must open with the word \"advertisement\" as its first text. We write every ad and follow-up text to that format.", url: FAQ },
      { rule: "Rule 4-7.12(c): disclosures in the ad's language", text: "If an ad uses a language other than English, the required disclosures must also appear in that language. A single line saying the firm speaks Spanish does not trigger this on its own.", url: FAQ },
      { rule: "Rule 4-7.13(b)(9): testimonials", text: "If a testimonial is used at all, it needs a disclaimer that prospective clients may not receive the same or similar results, among other conditions.", url: MAIL },
      { rule: "Rule 4-7.14(a)(4) to (6): specialist and expert claims", text: "A lawyer who is not board certified cannot claim certification, and any claim to specialize or be an expert must be objectively verifiable.", url: FAQ },
      { rule: "Rule 4-7.15(c) and (d): no celebrities or giveaways", text: "No celebrity voice or image, and no economic incentive, such as a give-away, to hire the lawyer or review the ad.", url: CHECKLIST },
      { rule: "Every edit is a new filing", text: "Board of Governors policy says any change of any kind makes a new advertisement with a new filing fee: $250 if filed on time and $750 if late, effective July 1, 2026. We settle the creative before it is filed.", url: ETAD },
    ],
    note: "For the full statewide picture, see our Florida law firm marketing page. Your firm files and approves every ad before launch.",
  },
  market: {
    intro: (
      <>
        The Florida Department of Highway Safety and Motor Vehicles reports these 2024 figures for Broward County, which includes Fort Lauderdale. FLHSMV notes the numbers may change as late reports arrive.
      </>
    ),
    facts: [
      { label: "Crashes in Broward County, 2024", value: "38,338", source: "FLHSMV 2024 Traffic Crash Facts", url: CRASH },
      { label: "Injuries in Broward County, 2024", value: "23,115", source: "FLHSMV 2024 Traffic Crash Facts", url: CRASH },
      { label: "Traffic fatalities in Broward County, 2024", value: "235", source: "FLHSMV 2024 Traffic Crash Facts", url: CRASH },
      { label: "Commercial motor vehicle crashes, 2024", value: "4,551", source: "FLHSMV 2024 Traffic Crash Facts", url: CRASH },
      { label: "Bicyclist crashes in Broward County, 2024", value: "1,008", source: "FLHSMV 2024 Traffic Crash Facts", url: CRASH },
      { label: "Motorcycle crashes in Broward County, 2024", value: "777", source: "FLHSMV 2024 Traffic Crash Facts", url: CRASH },
    ],
    outro: (
      <>
        Bicyclist crashes in Broward rose 13.26%, from 890 in 2023 to 1,008 in 2024, and 22 bicyclists died. Broward had the second highest crash total of any Florida county in 2024, behind only Miami-Dade with 60,000.
      </>
    ),
  },
  caseIntro: (
    <>
      These are the campaigns we build most often for Fort Lauderdale firms, each with its own ads and screening. See also <Link href="/personal-injury-marketing" className={A}>personal injury marketing</Link>.
    </>
  ),
  caseTypes: [
    { title: "Car accident leads", text: "Crashes on I-95, I-595, US 1 and city streets, screened for fault and injury.", href: "/car-accident-leads" },
    { title: "MVA leads", text: "Bicycle, pedestrian, rideshare and motorcycle crashes as separate campaigns.", href: "/exclusive-mva-leads" },
    { title: "Truck accident leads", text: "Commercial vehicle crashes, screened on vehicle type and injuries.", href: "/truck-accident-leads" },
    { title: "Slip and fall leads", text: "Premises injuries screened on where and when.", href: "/slip-and-fall-leads" },
  ],
  proofIntro:
    "None of these published results are from Fort Lauderdale. They are national campaigns: 530 leads in 7 days for a Texas personal injury firm, 76 MVA leads in 5 days and 203 MVA leads in 21 days. Past results do not guarantee future results.",
  approach: {
    title: "How we run campaigns for Fort Lauderdale firms",
    paras: [
      "Broward is a bilingual market for many firms, so we ask first which languages your intake team can serve. Where they handle both, we build matching English and Spanish ads, landing pages and forms, with the required disclosures repeated in Spanish.",
      "Since any edit to a filed ad counts as a new filing, we lock the creative before it goes to the Bar: hooks, images, disclaimers and the first-word label are all agreed first. That keeps your filing fees down and your launch date fixed.",
      <>Once live, every inquiry is screened, gets an instant reply and lands in your CRM. Read about <Link href="/legal-intake" className={A}>legal intake</Link>, or see <Link href="/law-firm-marketing/miami-fl" className={A}>Miami</Link> next door.</>,
    ],
  },
  nearby: {
    title: "Areas we serve around Fort Lauderdale",
    intro: "Campaigns can cover Broward County or target the cities your firm serves, including:",
    places: ["Hollywood", "Pembroke Pines", "Miramar", "Coral Springs", "Pompano Beach", "Davie", "Plantation", "Sunrise", "Deerfield Beach", "Weston", "Lauderhill", "Miami-Dade County"],
  },
  links: [
    { label: "Florida law firm marketing", href: "/law-firm-marketing/florida" },
    { label: "Miami law firm marketing", href: "/law-firm-marketing/miami-fl" },
    { label: "Jacksonville law firm marketing", href: "/law-firm-marketing/jacksonville-fl" },
    { label: "Exclusive MVA leads", href: "/exclusive-mva-leads" },
    { label: "Facebook ads for lawyers", href: "/facebook-ads-for-lawyers" },
    { label: "Personal injury marketing", href: "/personal-injury-marketing" },
  ],
  faqs: [
    { q: "How many crashes happen in Broward County?", a: "The FLHSMV 2024 Traffic Crash Facts report lists 38,338 crashes, 23,115 injuries and 235 fatalities in Broward County in 2024, down from 40,304 crashes in 2023." },
    { q: "Do Fort Lauderdale ads have to start with \"advertisement\"?", a: "Targeted social media ads and text messages must open with the word \"advertisement\" as their first text under Rule 4-7.18(b)(2)(B). We write every targeted ad and follow-up text that way." },
    { q: "Can Fort Lauderdale lawyers run ads in Spanish?", a: "Yes. Under Rule 4-7.12(c), if an ad uses a language other than English, the required disclosures must also appear in that language. Your firm files and approves each version." },
    { q: "Can a Fort Lauderdale lawyer call themselves a specialist in ads?", a: "Only with care. A lawyer who is not board certified cannot claim certification, and any claim to specialize or be an expert must be objectively verifiable under Rule 4-7.14. We keep ads focused on case types and how to get help." },
    { q: "What does it cost to change a filed ad?", a: "Board of Governors policy treats any change to an ad as a new advertisement with a new filing fee: $250 if filed on time and $750 if late, effective July 1, 2026." },
    { q: "Do you have results from Fort Lauderdale firms?", a: "Not yet published. Our published legal results are national campaigns, including 530 leads in 7 days for a Texas personal injury firm." },
  ],
};

export default function FortLauderdaleLawFirmMarketingPage() {
  return <CityPage c={config} />;
}

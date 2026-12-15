import type { Metadata } from "next";
import Link from "next/link";
import { CityPage, type CityPageConfig } from "@/components/leads/CityPage";
import { pageMeta } from "@/lib/seo";

const PATH = "/law-firm-marketing/jacksonville-fl";
const A = "font-bold text-purple-700 underline underline-offset-4";
const FAQ = "https://www.floridabar.org/ethics/etad/faqexpand/";
const CHECKLIST = "https://www.floridabar.org/ethics/etad/quick-reference-checklist-print-internet-sponsored-social-media-not-targeted-tv-radio-ads/";
const REFERRAL = "https://www.floridabar.org/ethics/etad/qualifying-providers-lawyer-referral-services/";
const TARGETED = "https://www.floridabar.org/ethics/etad/checklist-email-text-targeted-sm/";
const FILING = "https://www.floridabar.org/ethics/etad/advertising-filing-requirements/";
const CRASH = "https://www.flhsmv.gov/pdf/crashreports/2024-Crash-Report.pdf";

export const metadata: Metadata = pageMeta({
  title: "Law Firm Marketing in Jacksonville, FL | Scale With Ads",
  description:
    "Law firm marketing for Jacksonville personal injury firms: Meta ads in your own ad account, Florida Bar compliant creative, screened leads and fast intake across Duval County.",
  path: PATH,
});

const config: CityPageConfig = {
  path: PATH,
  place: "Jacksonville",
  placeType: "City",
  state: "Florida",
  crumbs: [["Law Firm Marketing", "/law-firm-marketing"], ["Florida", "/law-firm-marketing/florida"], ["Jacksonville", PATH]],
  h1: ["", "Law Firm Marketing", "in Jacksonville"],
  intro: (
    <>
      Duval County, which shares a consolidated government with Jacksonville, recorded 23,013 crashes and 15,480 injuries in 2024, according to the state&apos;s crash report. We help Jacksonville personal injury firms reach injured people with Facebook and Instagram ads in <strong className="text-stone-950">your own ad account</strong>, written and filed to Florida Bar rules.
    </>
  ),
  answerQuestion: "How do Jacksonville personal injury firms get cases from Facebook ads?",
  answer:
    "Jacksonville firms run a separate Meta ads campaign for each case type across Duval, Clay, St. Johns and Nassau counties, file boosted and sponsored posts with The Florida Bar, screen every inquiry and call back within minutes. Our published national campaigns ran at $17.13 to $26.93 per lead.",
  rules: {
    source: "The Florida Bar, ethics and advertising guidance",
    url: "https://www.floridabar.org/ethics/etad/",
    intro:
      "Jacksonville firms follow the same Florida Bar advertising rules as the rest of the state. These are the points that most often change how a Jacksonville social campaign is written, bought and launched. This is a summary, not legal advice.",
    points: [
      { rule: "Rule 4-7.20: boosted and sponsored posts", text: "Your firm's own Facebook page does not have to be filed, but boosted or sponsored posts must be filed for review unless their content is limited to Rule 4-7.16 information.", url: FAQ },
      { rule: "Rule 4-7.18(b)(1)(A): the 30-day window", text: "Targeted communications about an injury, death or accident involving the recipient or a relative are barred if fewer than 30 days have passed, so we use general social ads that people answer themselves.", url: TARGETED },
      { rule: "Rule 4-7.22: buying leads", text: "A lawyer may accept referrals only from a qualifying provider that complies with Rule 4-7.22, and must tell the Bar within 15 days of joining or leaving one. Running ads in your own account avoids that arrangement.", url: REFERRAL },
      { rule: "Rule 4-7.13(b)(6) and (7): dramatizations and actors", text: "A dramatized event, or an actor portraying a person in a profession or occupation, needs a disclaimer that is legible, audible and conspicuous.", url: CHECKLIST },
      { rule: "Rule 4-7.14(a)(7): fee statements", text: "An ad that quotes a fee must say whether the client pays costs. The Bar's checklist flags \"no fee unless we recover\" claims that leave out the cost disclosure.", url: CHECKLIST },
      { rule: "Rule 4-7.19: filing online", text: "Since July 2026, ads can be filed through the MyFloridaBar Member Portal, and the Bar responds within 15 days after a complete filing is received.", url: FILING },
    ],
    note: "For the full statewide picture, see our Florida law firm marketing page. Your firm files and approves every ad before launch.",
  },
  market: {
    intro: (
      <>
        The Florida Department of Highway Safety and Motor Vehicles reports these 2024 figures for Duval County. FLHSMV notes the numbers may change as late reports arrive.
      </>
    ),
    facts: [
      { label: "Crashes in Duval County, 2024", value: "23,013", source: "FLHSMV 2024 Traffic Crash Facts", url: CRASH },
      { label: "Injuries in Duval County, 2024", value: "15,480", source: "FLHSMV 2024 Traffic Crash Facts", url: CRASH },
      { label: "Traffic fatalities in Duval County, 2024", value: "153", source: "FLHSMV 2024 Traffic Crash Facts", url: CRASH },
      { label: "Commercial motor vehicle crashes, 2024", value: "2,797", source: "FLHSMV 2024 Traffic Crash Facts", url: CRASH },
      { label: "Motorcycle crashes in Duval County, 2024", value: "479", source: "FLHSMV 2024 Traffic Crash Facts", url: CRASH },
      { label: "Alcohol confirmed crashes, Duval County, 2024", value: "327", source: "FLHSMV 2024 Traffic Crash Facts", url: CRASH },
    ],
    outro: (
      <>
        Duval County also had 334 bicyclist crashes in 2024, and 36 people died in motorcycle crashes. Commercial vehicle crashes rose slightly, from 2,745 in 2023 to 2,797 in 2024.
      </>
    ),
  },
  caseIntro: (
    <>
      These are the campaigns we build most often for Jacksonville firms, each with its own ads and screening. See also <Link href="/personal-injury-marketing" className={A}>personal injury marketing</Link>.
    </>
  ),
  caseTypes: [
    { title: "Truck accident leads", text: "Commercial vehicle crashes on I-95, I-10 and I-295, screened on vehicle type and injuries.", href: "/truck-accident-leads" },
    { title: "Car accident leads", text: "Crashes across Duval County, screened for fault, injury and treatment.", href: "/car-accident-leads" },
    { title: "Motorcycle accident leads", text: "Rider crashes as their own campaign, with their own questions.", href: "/motorcycle-accident-leads" },
    { title: "Workers comp leads", text: "People hurt on the job, screened for reporting and claim status.", href: "/workers-comp-leads" },
  ],
  proofIntro:
    "None of these published results are from Jacksonville. They are national campaigns: 530 leads in 7 days for a Texas personal injury firm, 76 MVA leads in 5 days and 203 MVA leads in 21 days. Past results do not guarantee future results.",
  approach: {
    title: "How we run campaigns for Jacksonville firms",
    paras: [
      "Jacksonville covers a lot of ground, and its suburbs reach into Clay, St. Johns and Nassau counties. We set campaign areas to the places your firm serves, from the Beaches and Orange Park to St. Augustine and Fernandina Beach, so budget goes where you take cases.",
      "Because boosted and sponsored posts must be filed with the Bar, we plan backward from your launch date: case types and areas first, then creative, then filing, then launch. Ads avoid predictions about results, and any dramatization carries the required disclaimer.",
      <>Once live, every inquiry is screened, gets an instant reply and lands in your CRM, so your team can call within minutes. Read about <Link href="/legal-intake" className={A}>legal intake</Link> and <Link href="/facebook-ads-for-lawyers" className={A}>Facebook ads for lawyers</Link>.</>,
    ],
  },
  nearby: {
    title: "Areas we serve around Jacksonville",
    intro: "Campaigns can cover Duval County or target the cities and neighborhoods your firm serves, including:",
    places: ["Jacksonville Beach", "Atlantic Beach", "Neptune Beach", "Orange Park", "Fleming Island", "St. Augustine", "Ponte Vedra", "Fernandina Beach", "Yulee", "Middleburg", "Green Cove Springs"],
  },
  links: [
    { label: "Florida law firm marketing", href: "/law-firm-marketing/florida" },
    { label: "Orlando law firm marketing", href: "/law-firm-marketing/orlando-fl" },
    { label: "Tampa law firm marketing", href: "/law-firm-marketing/tampa-fl" },
    { label: "Truck accident leads", href: "/truck-accident-leads" },
    { label: "Facebook ads for lawyers", href: "/facebook-ads-for-lawyers" },
    { label: "Personal injury marketing", href: "/personal-injury-marketing" },
  ],
  faqs: [
    { q: "How many crashes happen in Duval County?", a: "The FLHSMV 2024 Traffic Crash Facts report lists 23,013 crashes, 15,480 injuries and 153 fatalities in Duval County in 2024, down from 23,967 crashes in 2023." },
    { q: "Do Jacksonville firms have to file Facebook ads with the Bar?", a: "In most cases, yes. The Bar's advertising FAQ says a firm's own Facebook page does not have to be filed, but boosted or sponsored posts must be filed for review under Rule 4-7.20 unless limited to Rule 4-7.16 information." },
    { q: "Can a Jacksonville firm buy personal injury leads?", a: "Only from a qualifying provider that complies with Rule 4-7.22. The provider may not share legal fees, and the lawyer must report to The Florida Bar within 15 days of joining or leaving. Ads in your own account avoid that arrangement." },
    { q: "Can Jacksonville firms contact accident victims directly?", a: "Targeted communications about an accident, injury or death cannot be sent until 30 days have passed. Our campaigns use general social ads, and people contact your firm through the form themselves." },
    { q: "How many truck crashes happen in Duval County?", a: "The FLHSMV 2024 report lists 2,797 crashes involving a commercial motor vehicle in Duval County in 2024, up from 2,745 in 2023." },
    { q: "Do you have results from Jacksonville firms?", a: "Not yet published. Our published legal results are national campaigns, including 530 leads in 7 days for a Texas personal injury firm." },
  ],
};

export default function JacksonvilleLawFirmMarketingPage() {
  return <CityPage c={config} />;
}

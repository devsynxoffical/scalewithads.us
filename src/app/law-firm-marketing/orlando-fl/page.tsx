import type { Metadata } from "next";
import Link from "next/link";
import { CityPage, type CityPageConfig } from "@/components/leads/CityPage";
import { pageMeta } from "@/lib/seo";

const PATH = "/law-firm-marketing/orlando-fl";
const A = "font-bold text-purple-700 underline underline-offset-4";
const FAQ = "https://www.floridabar.org/ethics/etad/faqexpand/";
const CHECKLIST = "https://www.floridabar.org/ethics/etad/quick-reference-checklist-print-internet-sponsored-social-media-not-targeted-tv-radio-ads/";
const FILING = "https://www.floridabar.org/ethics/etad/advertising-filing-requirements/";
const CRASH = "https://www.flhsmv.gov/pdf/crashreports/2024-Crash-Report.pdf";

export const metadata: Metadata = pageMeta({
  title: "Personal Injury Law Firm Marketing in Orlando, FL",
  description:
    "Orlando lawyer marketing for personal injury firms: Meta ads in English and Spanish, Florida Bar compliant, screened leads across Orange County.",
  path: PATH,
});

const config: CityPageConfig = {
  path: PATH,
  place: "Orlando",
  placeType: "City",
  state: "Florida",
  crumbs: [["Law Firm Marketing", "/law-firm-marketing"], ["Florida", "/law-firm-marketing/florida"], ["Orlando", PATH]],
  h1: ["Personal Injury", "Law Firm Marketing", "in Orlando"],
  intro: (
    <>
      Orange County recorded 25,415 crashes and 19,495 injuries in 2024, according to the state&apos;s crash report. We help Orlando personal injury firms reach injured people with Facebook and Instagram ads in <strong className="text-stone-950">your own ad account</strong>, written and filed to Florida Bar rules, in English and Spanish where your intake can serve both.
    </>
  ),
  answerQuestion: "How do Orlando personal injury firms get cases from Facebook ads?",
  answer:
    "Orlando firms run a separate Meta ads campaign for each case type across Orange, Osceola and Seminole counties, file boosted and sponsored posts with The Florida Bar, repeat required disclosures in Spanish when an ad is in Spanish, screen every inquiry and call back within minutes. Our published national campaigns ran at $17.13 to $26.93 per lead.",
  rules: {
    source: "The Florida Bar, ethics and advertising guidance",
    url: "https://www.floridabar.org/ethics/etad/",
    intro:
      "Orlando firms follow the same Florida Bar advertising rules as the rest of the state. Our Florida and Miami pages cover the filing window and the 30-day rule; these are the other points that shape an Orlando social campaign. This is a summary, not legal advice.",
    points: [
      { rule: "Rule 4-7.20: boosted and sponsored posts", text: "Your firm's own Facebook page does not have to be filed, but boosted or sponsored posts must be filed for review unless their content is limited to Rule 4-7.16 information.", url: FAQ },
      { rule: "Rule 4-7.12(c): disclosures in the ad's language", text: "If an ad uses a language other than English, the required disclosures must also appear in that language. A single line saying the firm speaks Spanish does not trigger this on its own.", url: FAQ },
      { rule: "Rule 4-7.13(b)(6) and (7): dramatizations and actors", text: "A dramatized event, or an actor portraying a person in a profession or occupation, needs a disclaimer that is legible, audible and conspicuous.", url: CHECKLIST },
      { rule: "Rule 4-7.14(a)(7): fee statements", text: "An ad that quotes a fee must say whether the client pays costs. The Bar's checklist flags \"no fee unless we recover\" claims that leave out the cost disclosure.", url: CHECKLIST },
      { rule: "Rule 4-7.15(c) and (d): no celebrities or giveaways", text: "No celebrity voice or image, and no economic incentive, such as a give-away, to hire the lawyer or review the ad.", url: CHECKLIST },
      { rule: "Rule 4-7.19: filing online", text: "Since July 2026, ads can be filed through the MyFloridaBar Member Portal, and the Bar responds within 15 days after a complete filing is received.", url: FILING },
    ],
    note: "For the full statewide picture, see our Florida law firm marketing page. Your firm files and approves every ad before launch.",
  },
  market: {
    intro: (
      <>
        The Florida Department of Highway Safety and Motor Vehicles reports these 2024 figures for Orange County, which includes Orlando. FLHSMV notes the numbers may change as late reports arrive.
      </>
    ),
    facts: [
      { label: "Crashes in Orange County, 2024", value: "25,415", source: "FLHSMV 2024 Traffic Crash Facts", url: CRASH },
      { label: "Injuries in Orange County, 2024", value: "19,495", source: "FLHSMV 2024 Traffic Crash Facts", url: CRASH },
      { label: "Traffic fatalities in Orange County, 2024", value: "153", source: "FLHSMV 2024 Traffic Crash Facts", url: CRASH },
      { label: "Commercial motor vehicle crashes, 2024", value: "2,828", source: "FLHSMV 2024 Traffic Crash Facts", url: CRASH },
      { label: "Bicyclist crashes in Orange County, 2024", value: "582", source: "FLHSMV 2024 Traffic Crash Facts", url: CRASH },
      { label: "Motorcycle crashes in Orange County, 2024", value: "550", source: "FLHSMV 2024 Traffic Crash Facts", url: CRASH },
    ],
    outro: (
      <>
        Crashes fell from 26,263 in 2023 and fatalities from 172. The 550 motorcycle crashes led to 487 injuries and 32 deaths, and the 2,828 commercial vehicle crashes to 964 injuries, so both are worth running as separate campaigns.
      </>
    ),
  },
  caseIntro: (
    <>
      These are the campaigns we build most for Orlando firms, each with its own ads and screening. For the full system, see <Link href="/personal-injury-marketing" className={A}>personal injury marketing</Link>.
    </>
  ),
  caseTypes: [
    { title: "Car accident leads", text: "I-4, toll road and city-street crashes, screened for fault and injury.", href: "/car-accident-leads" },
    { title: "Truck accident leads", text: "Commercial vehicle crashes as their own campaign.", href: "/truck-accident-leads" },
    { title: "Motorcycle accident leads", text: "Rider injury inquiries screened before intake.", href: "/motorcycle-accident-leads" },
    { title: "Slip and fall leads", text: "Premises injuries at stores, hotels and attractions, screened on where and when.", href: "/slip-and-fall-leads" },
  ],
  proofIntro:
    "None of these published results are from Orlando. They are national campaigns: 530 leads in 7 days for a Texas personal injury firm, 76 MVA leads in 5 days and 203 MVA leads in 21 days. Past results do not guarantee future results.",
  approach: {
    title: "How we run campaigns for Orlando firms",
    paras: [
      "Orlando firms often take cases from Orange, Osceola and Seminole counties, so we map each case type to the areas you actually serve. Where your intake team speaks Spanish, we build Spanish ads and pages with every required disclosure repeated in Spanish.",
      "Every boosted or sponsored post is prepared for Florida Bar filing, with no celebrities, no giveaways and a cost disclosure wherever fees are mentioned. If an ad uses actors or a dramatized scene, the disclaimer is built in.",
      <>Each inquiry is screened, gets an instant reply and is tracked to a signed case. See <Link href="/legal-intake" className={A}>legal intake</Link> or our <Link href="/law-firm-marketing/florida" className={A}>Florida</Link> page.</>,
    ],
  },
  nearby: {
    title: "Areas we serve around Orlando",
    intro: "Campaigns can cover Orange County or the surrounding counties your firm serves, including:",
    places: ["Kissimmee", "Winter Park", "Sanford", "Altamonte Springs", "Apopka", "Ocoee", "Winter Garden", "Oviedo", "Lake Nona", "Clermont", "Osceola County", "Seminole County"],
  },
  links: [
    { label: "Florida law firm marketing", href: "/law-firm-marketing/florida" },
    { label: "Tampa law firm marketing", href: "/law-firm-marketing/tampa-fl" },
    { label: "Miami law firm marketing", href: "/law-firm-marketing/miami-fl" },
    { label: "Motorcycle accident leads", href: "/motorcycle-accident-leads" },
    { label: "Facebook ads for lawyers", href: "/facebook-ads-for-lawyers" },
    { label: "Personal injury marketing", href: "/personal-injury-marketing" },
  ],
  faqs: [
    { q: "How many crashes happen in Orange County, Florida?", a: "The FLHSMV 2024 Traffic Crash Facts report lists 25,415 crashes in Orange County in 2024, with 19,495 injuries and 153 fatalities, down from 26,263 crashes and 172 fatalities in 2023." },
    { q: "Do Orlando law firms need to file boosted Facebook posts with The Florida Bar?", a: "Yes, in most cases. A firm's own Facebook page does not have to be filed, but boosted or sponsored posts must be filed for review under Rule 4-7.20 unless their content is limited to the information allowed by Rule 4-7.16." },
    { q: "Can Orlando firms run Facebook ads in Spanish?", a: "Yes. Under Rule 4-7.12(c), if an ad uses a language other than English, the required disclosures must also appear in that language. A single line saying the firm speaks Spanish does not trigger the requirement on its own." },
    { q: "Can an Orlando ad offer a gift card to people who call?", a: "No. Rule 4-7.15(d) bars ads that offer an economic incentive, such as a give-away, to hire the lawyer or review the ad, and Rule 4-7.15(c) bars using a celebrity's voice or image." },
    { q: "Which Orlando crash cases are worth their own campaign?", a: "Orange County recorded 550 motorcycle crashes, 582 bicyclist crashes and 2,828 commercial motor vehicle crashes in 2024, according to FLHSMV. Each involves different injuries and questions, so separate campaigns with their own screening usually work better." },
    { q: "Do Orlando campaigns cover Kissimmee and Seminole County?", a: "Yes. Campaign areas follow the places your firm serves, such as Kissimmee, Winter Park, Sanford, Altamonte Springs, Lake Nona and Clermont, across Orange, Osceola and Seminole counties." },
    { q: "Do you have results from Orlando firms?", a: "Not yet published. Our published legal results are national campaigns, including 530 leads in 7 days for a Texas personal injury firm." },
  ],
};

export default function OrlandoLawFirmMarketingPage() {
  return <CityPage c={config} />;
}

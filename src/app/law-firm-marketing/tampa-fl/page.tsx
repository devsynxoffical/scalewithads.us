import type { Metadata } from "next";
import Link from "next/link";
import { CityPage, type CityPageConfig } from "@/components/leads/CityPage";
import { pageMeta } from "@/lib/seo";

const PATH = "/law-firm-marketing/tampa-fl";
const A = "font-bold text-purple-700 underline underline-offset-4";
const REFERRAL = "https://www.floridabar.org/ethics/etad/qualifying-providers-lawyer-referral-services/";
const TARGETED = "https://www.floridabar.org/ethics/etad/checklist-email-text-targeted-sm/";
const FAQ = "https://www.floridabar.org/ethics/etad/faqexpand/";
const ETAD = "https://www.floridabar.org/ethics/etad/";
const CRASH = "https://www.flhsmv.gov/pdf/crashreports/2024-Crash-Report.pdf";

export const metadata: Metadata = pageMeta({
  title: "Personal Injury Law Firm Marketing in Tampa, FL",
  description:
    "Personal injury marketing for Tampa law firms: Meta ads in your own ad account, Florida Bar compliant, screened leads across Tampa Bay.",
  path: PATH,
});

const config: CityPageConfig = {
  path: PATH,
  place: "Tampa",
  placeType: "City",
  state: "Florida",
  crumbs: [["Law Firm Marketing", "/law-firm-marketing"], ["Florida", "/law-firm-marketing/florida"], ["Tampa", PATH]],
  h1: ["Personal Injury", "Law Firm Marketing", "in Tampa"],
  intro: (
    <>
      Hillsborough County recorded 26,269 crashes in 2024, more than Orange County, according to the state&apos;s crash report. We help Tampa personal injury firms reach injured people across Tampa Bay with Facebook and Instagram ads in <strong className="text-stone-950">your own ad account</strong>, written and filed to Florida Bar rules.
    </>
  ),
  answerQuestion: "How do Tampa personal injury firms get cases from Facebook ads?",
  answer:
    "Tampa firms run a separate Meta ads campaign for each case type across Hillsborough, Pinellas and Pasco counties, keep ads to verifiable claims, file every version with The Florida Bar, screen every inquiry and call back within minutes. Running ads in the firm's own account avoids the Rule 4-7.22 rules on referral providers. Our published national campaigns ran at $17.13 to $26.93 per lead.",
  rules: {
    source: "The Florida Bar, ethics and advertising guidance",
    url: ETAD,
    intro:
      "Tampa firms follow the same Florida Bar advertising rules as the rest of the state. These are the points that matter most when a Tampa firm chooses between buying leads and running its own ads. This is a summary, not legal advice.",
    points: [
      { rule: "Rule 4-7.22: lead generators and referral services", text: "A lawyer may accept referrals only from a qualifying provider that complies with Rule 4-7.22, and must tell the Bar within 15 days of joining or leaving one.", url: REFERRAL },
      { rule: "Rule 4-7.22: no fee sharing", text: "The provider may not receive any fee that divides or shares legal fees, apart from The Florida Bar Lawyer Referral Service and bar-approved services.", url: REFERRAL },
      { rule: "Rule 4-7.18(b)(1)(A): the 30-day window", text: "Targeted communications about an injury, death or accident involving the recipient or a relative are barred if fewer than 30 days have passed.", url: TARGETED },
      { rule: "Rule 4-7.18(b)(2)(G): say how you know", text: "If a targeted ad is prompted by a specific occurrence involving the recipient or family, it must say how the lawyer got the information.", url: TARGETED },
      { rule: "Rule 4-7.14(a)(4) to (6): specialist and expert claims", text: "A lawyer who is not board certified cannot claim certification, and any claim to specialize or be an expert must be objectively verifiable.", url: FAQ },
      { rule: "Every edit is a new filing", text: "Board of Governors policy says any change of any kind makes a new advertisement with a new filing fee: $250 if filed on time and $750 if late, effective July 1, 2026.", url: ETAD },
    ],
    note: "For the full statewide picture, see our Florida law firm marketing page. Your firm files and approves every ad before launch.",
  },
  market: {
    intro: (
      <>
        The Florida Department of Highway Safety and Motor Vehicles reports these 2024 figures for Hillsborough County, which includes Tampa. FLHSMV notes the numbers may change as late reports arrive.
      </>
    ),
    facts: [
      { label: "Crashes in Hillsborough County, 2024", value: "26,269", source: "FLHSMV 2024 Traffic Crash Facts", url: CRASH },
      { label: "Injuries in Hillsborough County, 2024", value: "17,359", source: "FLHSMV 2024 Traffic Crash Facts", url: CRASH },
      { label: "Traffic fatalities in Hillsborough, 2024", value: "180", source: "FLHSMV 2024 Traffic Crash Facts", url: CRASH },
      { label: "Commercial motor vehicle crashes, 2024", value: "2,982", source: "FLHSMV 2024 Traffic Crash Facts", url: CRASH },
      { label: "Bicyclist crashes in Hillsborough, 2024", value: "687", source: "FLHSMV 2024 Traffic Crash Facts", url: CRASH },
      { label: "Motorcycle crashes in Hillsborough, 2024", value: "572", source: "FLHSMV 2024 Traffic Crash Facts", url: CRASH },
    ],
    outro: (
      <>
        Crashes fell from 27,474 in 2023 and fatalities from 230, but bicyclist crashes rose 14.12% from 602, with 649 bicyclist injuries and 17 deaths in 2024. Hillsborough also recorded 458 alcohol confirmed crashes.
      </>
    ),
  },
  caseIntro: (
    <>
      These are the campaigns we build most for Tampa firms, each with its own ads and screening. For the full system, see <Link href="/personal-injury-marketing" className={A}>personal injury marketing</Link>.
    </>
  ),
  caseTypes: [
    { title: "Car accident leads", text: "I-4, I-275 and city-street crashes, screened for fault and injury.", href: "/car-accident-leads" },
    { title: "Truck accident leads", text: "Commercial vehicle crashes as their own campaign.", href: "/truck-accident-leads" },
    { title: "MVA leads", text: "Bicycle, pedestrian and rideshare crashes as their own campaigns.", href: "/exclusive-mva-leads" },
    { title: "Motorcycle accident leads", text: "Rider injury inquiries screened before intake.", href: "/motorcycle-accident-leads" },
  ],
  proofIntro:
    "None of these published results are from Tampa. They are national campaigns: 530 leads in 7 days for a Texas personal injury firm, 76 MVA leads in 5 days and 203 MVA leads in 21 days. Past results do not guarantee future results.",
  approach: {
    title: "How we run campaigns for Tampa firms",
    paras: [
      "Many Florida firms buy leads, which brings in Rule 4-7.22: the provider must qualify, cannot share fees, and the firm must report to the Bar. We take a simpler route. Ads run in your own account, inquiries go straight to your firm, and nobody else is referring the case.",
      "Because any change makes a new filing, we plan Tampa creative in batches, so each round of filing covers a full set of tested ads. Claims stay objective and verifiable, with no certification claims unless your lawyers are board certified.",
      <>Each inquiry is screened, gets an instant reply and is tracked to a signed case. See <Link href="/legal-intake" className={A}>legal intake</Link> or our <Link href="/law-firm-marketing/florida" className={A}>Florida</Link> page.</>,
    ],
  },
  nearby: {
    title: "Areas we serve around Tampa",
    intro: "Campaigns can cover Hillsborough County or the Tampa Bay counties your firm serves, including:",
    places: ["St. Petersburg", "Clearwater", "Brandon", "Riverview", "Plant City", "Temple Terrace", "Wesley Chapel", "Lakeland", "Largo", "Pinellas County", "Pasco County"],
  },
  links: [
    { label: "Florida law firm marketing", href: "/law-firm-marketing/florida" },
    { label: "Orlando law firm marketing", href: "/law-firm-marketing/orlando-fl" },
    { label: "Miami law firm marketing", href: "/law-firm-marketing/miami-fl" },
    { label: "Pay per lead explained", href: "/pay-per-lead-for-attorneys" },
    { label: "Exclusive MVA leads", href: "/exclusive-mva-leads" },
    { label: "Personal injury marketing", href: "/personal-injury-marketing" },
  ],
  faqs: [
    { q: "How many crashes happen in Hillsborough County?", a: "The FLHSMV 2024 Traffic Crash Facts report lists 26,269 crashes in Hillsborough County in 2024, with 17,359 injuries and 180 fatalities. Crashes fell from 27,474 in 2023 and fatalities from 230." },
    { q: "Can a Tampa firm buy leads from a lead generator in Florida?", a: "Only from a qualifying provider that complies with Rule 4-7.22. The provider may not share legal fees, and the lawyer must report to The Florida Bar within 15 days of joining or leaving. Running ads in your own account avoids that arrangement." },
    { q: "Can Tampa lawyers call themselves experts in Facebook ads?", a: "Only with care. A lawyer who is not board certified cannot claim certification, and any claim to specialize or be an expert must be objectively verifiable under Rule 4-7.14." },
    { q: "Does changing a Florida ad mean filing it again?", a: "Yes. Board of Governors policy says any change of any kind makes a new advertisement with a new filing fee. Since July 1, 2026 the fee is $250 if filed on time and $750 if late." },
    { q: "Are bicycle accident cases growing in Hillsborough County?", a: "FLHSMV reports 687 bicyclist crashes in Hillsborough County in 2024, up 14.12% from 602 in 2023, with 649 bicyclist injuries and 17 deaths." },
    { q: "Do Tampa campaigns cover St. Petersburg and Clearwater?", a: "Yes. Campaign areas are set to the parts of Tampa Bay your firm serves, such as St. Petersburg, Clearwater, Brandon, Riverview, Wesley Chapel and Lakeland, across Hillsborough, Pinellas and Pasco counties." },
    { q: "Do you have results from Tampa firms?", a: "Not yet published. Our published legal results are national campaigns, including 530 leads in 7 days for a Texas personal injury firm." },
  ],
};

export default function TampaLawFirmMarketingPage() {
  return <CityPage c={config} />;
}

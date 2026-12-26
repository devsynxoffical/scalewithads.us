import type { Metadata } from "next";
import Link from "next/link";
import { CityPage, type CityPageConfig } from "@/components/leads/CityPage";
import { pageMeta } from "@/lib/seo";
import { TX, TX_FAQ, TX_RULE_POINTS as P, TX_RULES_SOURCE, txBar } from "@/lib/texas";

const PATH = "/law-firm-marketing/austin-tx";
const A = "font-bold text-purple-700 underline underline-offset-4";

export const metadata: Metadata = pageMeta({
  title: "Personal Injury Law Firm Marketing in Austin, TX",
  description:
    "Personal injury lawyer advertising agency for Austin firms: Meta ads in your own account, State Bar of Texas compliant, screened leads across Travis County.",
  path: PATH,
});

const config: CityPageConfig = {
  path: PATH,
  place: "Austin",
  placeType: "City",
  state: "Texas",
  crumbs: [["Law Firm Marketing", "/law-firm-marketing"], ["Texas", "/law-firm-marketing/texas"], ["Austin", PATH]],
  h1: ["Personal Injury", "Law Firm Marketing", "in Austin"],
  intro: (
    <>
      Travis County had 15,939 crashes in 2025 and one active attorney for every 119 residents, a higher lawyer density than Dallas, Harris or Bexar County, according to TxDOT and the State Bar of Texas. We help Austin personal injury firms reach injured people with Facebook and Instagram ads in <strong className="text-stone-950">your own ad account</strong>, screened and followed up within minutes.
    </>
  ),
  answerQuestion: "How do Austin personal injury firms get cases from Facebook ads?",
  answer:
    "Austin firms run a separate Meta ads campaign for each case type across Travis County and the nearby counties they serve, name a responsible lawyer and primary practice location in every ad, send clicks to short screening forms, and call back within minutes. Our published campaign for a Texas personal injury firm produced 530 leads in 7 days.",
  rules: {
    source: TX_RULES_SOURCE,
    url: TX.RULES,
    intro:
      "Austin lawyers follow Part VII of the Texas Disciplinary Rules of Professional Conduct, in the edition effective March 7, 2025. In a county with this many lawyers per resident, these are the rules that shape an Austin social campaign. This is a summary, not legal advice.",
    points: [P.misleading, P.disclosures, P.solicitation, P.leads, P.filing, P.employment],
    note: "See the full statewide picture on our Texas law firm marketing page. Your firm approves and files every ad.",
  },
  market: {
    intro: (
      <>
        TxDOT&apos;s 2025 crash records and the State Bar&apos;s 2025-26 profiles show the demand and the competition in Travis County, which includes most of Austin.
      </>
    ),
    facts: [
      { label: "Crashes in Travis County, 2025", value: "15,939", source: "TxDOT crashes and injuries by county", url: TX.COUNTY },
      { label: "Traffic deaths in Travis County, 2025", value: "143", source: "TxDOT crashes and injuries by county", url: TX.COUNTY },
      { label: "Suspected serious injuries, Travis County, 2025", value: "493", source: "TxDOT crashes and injuries by county", url: TX.COUNTY },
      { label: "Crashes in the City of Austin, 2025", value: "11,032", source: "TxDOT crashes and injuries, cities and towns", url: TX.CITIES },
      { label: "Active attorneys in Travis County", value: "11,667", source: "State Bar of Texas, 2025-26 Travis County profile", url: txBar(71548) },
      { label: "Attorneys to residents, Travis County", value: "1 to 119", source: "State Bar of Texas, 2025-26 density by metro area", url: txBar(71538) },
    ],
    outro: (
      <>
        Travis County also recorded 5,272 crashes involving a distracted driver, 1,140 alcohol-related crashes and 648 crashes involving a commercial motor vehicle in 2025 (<a href={TX.DISTRACTED} target="_blank" rel="noopener noreferrer" className={A}>TxDOT distracted driver data</a>). Many Travis County lawyers work in government, 1,527 by the Bar&apos;s count, but the private market is still crowded, so speed to lead matters.
      </>
    ),
  },
  caseIntro: (
    <>
      These are the campaigns we build most for Austin firms, each with its own ads and screening. For the full system, see <Link href="/personal-injury-marketing" className={A}>personal injury marketing</Link>.
    </>
  ),
  caseTypes: [
    { title: "Car accident leads", text: "Crashes on I-35, MoPac, US 183 and city streets, screened for fault and injury.", href: "/car-accident-leads" },
    { title: "Motorcycle accident leads", text: "Rider crashes as their own campaign, with their own questions.", href: "/motorcycle-accident-leads" },
    { title: "Truck accident leads", text: "Commercial vehicle crashes, screened on vehicle type and injuries.", href: "/truck-accident-leads" },
    { title: "MVA leads", text: "Rideshare, pedestrian and bicycle crashes as separate campaigns.", href: "/exclusive-mva-leads" },
  ],
  proofIntro:
    "Our published results include 530 leads in 7 days for a Texas personal injury firm, plus national campaigns with 76 MVA leads in 5 days and 203 MVA leads in 21 days. None of these are from Austin. Past results do not guarantee future results.",
  approach: {
    title: "How we run campaigns for Austin firms",
    paras: [
      "Austin spills into Williamson and Hays counties, so we set campaign areas to the cities your firm actually serves, from Austin and Pflugerville to Round Rock, Cedar Park, Georgetown, Kyle and San Marcos, and leave out places where you do not take cases.",
      "With one lawyer for every 119 residents in Travis County, an injured person who fills in a form will often hear from more than one firm. Every inquiry gets an instant text and a fast call, and every ad names the responsible lawyer and practice location and is ready to file with the State Bar.",
      <>Each inquiry is screened and tracked to a signed case. See <Link href="/legal-intake" className={A}>legal intake</Link> or the rest of <Link href="/law-firm-marketing/texas" className={A}>Texas</Link>.</>,
    ],
  },
  nearby: {
    title: "Areas we serve around Austin",
    intro: "Campaigns can cover the city, Travis County or the Central Texas counties your firm serves, including:",
    places: ["Pflugerville", "Round Rock", "Cedar Park", "Leander", "Georgetown", "Lakeway", "Manor", "Kyle", "Buda", "San Marcos", "Williamson County", "Hays County"],
  },
  links: [
    { label: "Texas law firm marketing", href: "/law-firm-marketing/texas" },
    { label: "San Antonio law firm marketing", href: "/law-firm-marketing/san-antonio-tx" },
    { label: "Fort Worth law firm marketing", href: "/law-firm-marketing/fort-worth-tx" },
    { label: "Motorcycle accident leads", href: "/motorcycle-accident-leads" },
    { label: "Facebook ads for lawyers", href: "/facebook-ads-for-lawyers" },
    { label: "Personal injury marketing", href: "/personal-injury-marketing" },
  ],
  faqs: [
    { q: "How many crashes happen in Travis County?", a: "TxDOT's 2025 county crash data lists 15,939 crashes and 143 deaths in Travis County, with 493 suspected serious injuries. The City of Austin alone recorded 11,032 crashes." },
    { q: "How many lawyers practice in Austin?", a: "The State Bar of Texas 2025-26 profile lists 11,667 active attorneys in Travis County, and its density table shows one attorney for every 119 residents, compared with 1 to 150 in Dallas County and 1 to 195 in Harris County." },
    TX_FAQ.leads,
    TX_FAQ.content,
    TX_FAQ.filing,
    { q: "Do you offer social media management or email marketing for Austin law firms?", a: "No. We run paid Facebook and Instagram ads for Austin personal injury firms, with the landing pages, screening forms and instant follow-up that turn clicks into cases. We do not post organic content, send email newsletters or build full firm websites." },
    { q: "Do you have results from Austin firms?", a: "Not yet published. Our published results include 530 leads in 7 days for a Texas personal injury firm. Past results do not guarantee future results." },
  ],
};

export default function AustinLawFirmMarketingPage() {
  return <CityPage c={config} />;
}

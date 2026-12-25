import type { Metadata } from "next";
import Link from "next/link";
import { CityPage, type CityPageConfig } from "@/components/leads/CityPage";
import { pageMeta } from "@/lib/seo";
import { TX, TX_FAQ, TX_RULE_POINTS as P, TX_RULES_SOURCE, txBar } from "@/lib/texas";

const PATH = "/law-firm-marketing/dallas-tx";
const A = "font-bold text-purple-700 underline underline-offset-4";

export const metadata: Metadata = pageMeta({
  title: "Personal Injury Law Firm Marketing in Dallas, TX",
  description:
    "Personal injury lawyer advertising for Dallas firms: Meta ads in your own ad account, State Bar of Texas compliant, screened leads across DFW.",
  path: PATH,
});

const config: CityPageConfig = {
  path: PATH,
  place: "Dallas",
  placeType: "City",
  state: "Texas",
  crumbs: [["Law Firm Marketing", "/law-firm-marketing"], ["Texas", "/law-firm-marketing/texas"], ["Dallas", PATH]],
  h1: ["Personal Injury", "Law Firm Marketing", "in Dallas"],
  intro: (
    <>
      Dallas County had 43,946 crashes in 2025 and one active attorney for every 150 residents, according to TxDOT and the State Bar of Texas. We help Dallas personal injury firms reach injured people across DFW with Facebook and Instagram ads in <strong className="text-stone-950">your own ad account</strong>, screened and followed up within minutes.
    </>
  ),
  answerQuestion: "How do Dallas personal injury firms get cases from Facebook ads?",
  answer:
    "Dallas firms run a separate Meta ads campaign for each case type across Dallas County and the DFW counties they serve, name a responsible lawyer and primary practice location in every ad, send clicks to short screening forms, and call back within minutes. Our published campaign for a Texas personal injury firm produced 530 leads in 7 days.",
  rules: {
    source: TX_RULES_SOURCE,
    url: TX.RULES,
    intro:
      "Dallas lawyers follow Part VII of the Texas Disciplinary Rules of Professional Conduct, in the edition effective March 7, 2025. With more lawyers per resident than Harris or Bexar County, these are the rules that matter most for a Dallas campaign. This is a summary, not legal advice.",
    points: [P.misleading, P.results, P.disclosures, P.leads, P.employment, P.filing],
    note: "See the full statewide picture on our Texas law firm marketing page. Your firm approves and files every ad.",
  },
  market: {
    intro: (
      <>
        TxDOT&apos;s 2025 crash records and the State Bar&apos;s 2025-26 profiles show the demand and the competition in Dallas County.
      </>
    ),
    facts: [
      { label: "Crashes in Dallas County, 2025", value: "43,946", source: "TxDOT crashes and injuries by county", url: TX.COUNTY },
      { label: "Traffic deaths in Dallas County, 2025", value: "274", source: "TxDOT crashes and injuries by county", url: TX.COUNTY },
      { label: "Suspected serious injuries, Dallas County, 2025", value: "1,664", source: "TxDOT crashes and injuries by county", url: TX.COUNTY },
      { label: "Crashes in the City of Dallas, 2025", value: "24,677", source: "TxDOT crashes and injuries, cities and towns", url: TX.CITIES },
      { label: "Active attorneys in Dallas County", value: "17,719", source: "State Bar of Texas, 2025-26 Dallas County profile", url: txBar(71544) },
      { label: "Attorneys to residents, Dallas County", value: "1 to 150", source: "State Bar of Texas, 2025-26 density by metro area", url: txBar(71538) },
    ],
    outro: (
      <>
        Dallas County also recorded 3,778 crashes involving a commercial motor vehicle and 1,986 alcohol-related crashes in 2025. With that many lawyers per resident, speed to lead decides who signs the case.
      </>
    ),
  },
  caseIntro: (
    <>
      These are the campaigns we build most for Dallas firms, each with its own ads and screening. For the full system, see <Link href="/personal-injury-marketing" className={A}>personal injury marketing</Link>.
    </>
  ),
  caseTypes: [
    { title: "Car accident leads", text: "Freeway and city-street crashes, screened for fault and injury.", href: "/car-accident-leads" },
    { title: "Truck accident leads", text: "Commercial vehicle crashes on I-35E, I-30, I-20 and I-635.", href: "/truck-accident-leads" },
    { title: "MVA leads", text: "Rideshare, pedestrian and motorcycle crashes as their own campaigns.", href: "/exclusive-mva-leads" },
    { title: "Slip and fall leads", text: "Premises injuries screened on where and when.", href: "/slip-and-fall-leads" },
  ],
  proofIntro:
    "Our published results include 530 leads in 7 days for a Texas personal injury firm, plus national campaigns with 76 MVA leads in 5 days and 203 MVA leads in 21 days. Past results do not guarantee future results.",
  approach: {
    title: "How we run campaigns for Dallas firms",
    paras: [
      "DFW spreads across Dallas, Collin, Denton and Tarrant counties. We set campaign areas to the cities your firm actually serves, from Dallas and Irving to Plano, Frisco and Arlington, so budget is not spent where you do not take cases.",
      "In a county with one lawyer for every 150 residents, the firm that calls first usually wins. Every inquiry gets an instant text and a fast call, and every ad names the responsible lawyer and practice location and is ready to file with the State Bar.",
      <>Each inquiry is screened and tracked to a signed case. See <Link href="/legal-intake" className={A}>legal intake</Link> or the rest of <Link href="/law-firm-marketing/texas" className={A}>Texas</Link>.</>,
    ],
  },
  nearby: {
    title: "Areas we serve around Dallas",
    intro: "Campaigns can cover the city, Dallas County or the DFW counties your firm serves, including:",
    places: ["Irving", "Garland", "Grand Prairie", "Mesquite", "Richardson", "Carrollton", "Rowlett", "DeSoto", "Duncanville", "Plano", "Frisco", "Arlington"],
  },
  links: [
    { label: "Texas law firm marketing", href: "/law-firm-marketing/texas" },
    { label: "Houston law firm marketing", href: "/law-firm-marketing/houston-tx" },
    { label: "San Antonio law firm marketing", href: "/law-firm-marketing/san-antonio-tx" },
    { label: "Car accident leads", href: "/car-accident-leads" },
    { label: "Legal intake", href: "/legal-intake" },
    { label: "Personal injury marketing", href: "/personal-injury-marketing" },
  ],
  faqs: [
    { q: "How many crashes happen in Dallas County?", a: "TxDOT's 2025 county crash data lists 43,946 crashes and 274 deaths in Dallas County, with 1,664 suspected serious injuries. The City of Dallas alone recorded 24,677 crashes." },
    { q: "How competitive is the Dallas legal market?", a: "The State Bar of Texas 2025-26 profile lists 17,719 active attorneys in Dallas County, and its density table shows one attorney for every 150 residents, compared with 1 to 195 in Harris County and 1 to 322 in Bexar County." },
    TX_FAQ.results,
    TX_FAQ.content,
    TX_FAQ.filing,
    { q: "Do Dallas campaigns cover Plano, Frisco and the rest of DFW?", a: "Yes. Campaign areas are set to the cities your firm serves, such as Irving, Garland, Richardson, Plano, Frisco and Arlington, so budget is not spent in counties where you do not take cases." },
    { q: "Do you have results from Texas firms?", a: "Yes. Our published results include 530 leads in 7 days for a Texas personal injury firm. Past results do not guarantee future results." },
  ],
};

export default function DallasLawFirmMarketingPage() {
  return <CityPage c={config} />;
}

import type { Metadata } from "next";
import Link from "next/link";
import { CityPage, type CityPageConfig } from "@/components/leads/CityPage";
import { pageMeta } from "@/lib/seo";
import { TX, TX_FAQ, TX_RULE_POINTS as P, TX_RULES_SOURCE, txBar } from "@/lib/texas";

const PATH = "/law-firm-marketing/fort-worth-tx";
const A = "font-bold text-purple-700 underline underline-offset-4";

export const metadata: Metadata = pageMeta({
  title: "Personal Injury Law Firm Marketing in Fort Worth, TX",
  description:
    "Fort Worth lawyer marketing for personal injury firms: Meta ads in your own account, State Bar of Texas compliant, screened leads across Tarrant County.",
  path: PATH,
});

const config: CityPageConfig = {
  path: PATH,
  place: "Fort Worth",
  placeType: "City",
  state: "Texas",
  crumbs: [["Law Firm Marketing", "/law-firm-marketing"], ["Texas", "/law-firm-marketing/texas"], ["Fort Worth", PATH]],
  h1: ["Personal Injury", "Law Firm Marketing", "in Fort Worth"],
  intro: (
    <>
      Tarrant County had 30,433 crashes in 2025 but only one active attorney for every 376 residents, according to TxDOT and the State Bar of Texas. We help Fort Worth personal injury firms reach injured people with Facebook and Instagram ads in <strong className="text-stone-950">your own ad account</strong>, screened and followed up within minutes.
    </>
  ),
  answerQuestion: "How do Fort Worth personal injury firms get cases from Facebook ads?",
  answer:
    "Fort Worth firms run a separate Meta ads campaign for each case type across Tarrant County and the western DFW counties they serve, name a responsible lawyer and primary practice location in every ad, send clicks to short screening forms, and call back within minutes. Our published campaign for a Texas personal injury firm produced 530 leads in 7 days.",
  rules: {
    source: TX_RULES_SOURCE,
    url: TX.RULES,
    intro:
      "Fort Worth lawyers follow Part VII of the Texas Disciplinary Rules of Professional Conduct, in the edition effective March 7, 2025. These are the rules that matter most when a Fort Worth firm runs its own social ads. This is a summary, not legal advice.",
    points: [P.misleading, P.results, P.disclosures, P.solicitation, P.leads, P.filing],
    note: "See the full statewide picture on our Texas law firm marketing page. Your firm approves and files every ad.",
  },
  market: {
    intro: (
      <>
        TxDOT&apos;s 2025 crash records and the State Bar&apos;s 2025-26 profiles show the demand and the competition in Tarrant County, which includes Fort Worth and Arlington.
      </>
    ),
    facts: [
      { label: "Crashes in Tarrant County, 2025", value: "30,433", source: "TxDOT crashes and injuries by county", url: TX.COUNTY },
      { label: "Traffic deaths in Tarrant County, 2025", value: "190", source: "TxDOT crashes and injuries by county", url: TX.COUNTY },
      { label: "Suspected serious injuries, Tarrant County, 2025", value: "1,076", source: "TxDOT crashes and injuries by county", url: TX.COUNTY },
      { label: "Crashes in the City of Fort Worth, 2025", value: "15,680", source: "TxDOT crashes and injuries, cities and towns", url: TX.CITIES },
      { label: "Active attorneys in Tarrant County", value: "5,986", source: "State Bar of Texas, 2025-26 Tarrant County profile", url: txBar(71547) },
      { label: "Attorneys to residents, Tarrant County", value: "1 to 376", source: "State Bar of Texas, 2025-26 density by metro area", url: txBar(71538) },
    ],
    outro: (
      <>
        Tarrant County also recorded 7,387 crashes involving a distracted driver and 2,183 crashes involving a commercial motor vehicle in 2025 (<a href={TX.CMV} target="_blank" rel="noopener noreferrer" className={A}>TxDOT commercial vehicle data</a>). It had nearly twice the crashes of Travis County in 2025 with about half as many lawyers. That gap is why we treat Fort Worth as its own market, not as an add-on to a Dallas campaign.
      </>
    ),
  },
  caseIntro: (
    <>
      These are the campaigns we build most for Fort Worth firms, each with its own ads and screening. For the full system, see <Link href="/personal-injury-marketing" className={A}>personal injury marketing</Link>.
    </>
  ),
  caseTypes: [
    { title: "Truck accident leads", text: "Commercial vehicle crashes on I-35W, I-20, I-30 and Loop 820.", href: "/truck-accident-leads" },
    { title: "Car accident leads", text: "Highway and city-street crashes, screened for fault and injury.", href: "/car-accident-leads" },
    { title: "MVA leads", text: "Rideshare, pedestrian and motorcycle crashes as their own campaigns.", href: "/exclusive-mva-leads" },
    { title: "Workers comp leads", text: "People hurt on the job, screened for reporting and claim status.", href: "/workers-comp-leads" },
  ],
  proofIntro:
    "Our published results include 530 leads in 7 days for a Texas personal injury firm, plus national campaigns with 76 MVA leads in 5 days and 203 MVA leads in 21 days. None of these are from Fort Worth. Past results do not guarantee future results.",
  approach: {
    title: "How we run campaigns for Fort Worth firms",
    paras: [
      "The west side of DFW runs from Fort Worth and Arlington out to Parker and Johnson counties. We set campaign areas to the cities your firm actually serves, so budget is not spent in Dallas County if you do not take cases there.",
      "With 2,183 commercial vehicle crashes in Tarrant County in 2025, truck cases deserve their own campaign, with screening questions about the vehicle, the employer and the injuries. Every ad names the responsible lawyer and practice location and is ready to file with the State Bar.",
      <>Each inquiry gets an instant reply, a fast call and is tracked to a signed case. See <Link href="/legal-intake" className={A}>legal intake</Link> or the rest of <Link href="/law-firm-marketing/texas" className={A}>Texas</Link>.</>,
    ],
  },
  nearby: {
    title: "Areas we serve around Fort Worth",
    intro: "Campaigns can cover the city, Tarrant County or the western DFW counties your firm serves, including:",
    places: ["Arlington", "Grand Prairie", "Mansfield", "North Richland Hills", "Euless", "Bedford", "Hurst", "Keller", "Grapevine", "Burleson", "Weatherford", "Denton"],
  },
  links: [
    { label: "Texas law firm marketing", href: "/law-firm-marketing/texas" },
    { label: "Dallas law firm marketing", href: "/law-firm-marketing/dallas-tx" },
    { label: "Austin law firm marketing", href: "/law-firm-marketing/austin-tx" },
    { label: "Truck accident leads", href: "/truck-accident-leads" },
    { label: "Legal intake", href: "/legal-intake" },
    { label: "Personal injury marketing", href: "/personal-injury-marketing" },
  ],
  faqs: [
    { q: "How many crashes happen in Tarrant County?", a: "TxDOT's 2025 county crash data lists 30,433 crashes and 190 deaths in Tarrant County, with 1,076 suspected serious injuries. The City of Fort Worth alone recorded 15,680 crashes." },
    { q: "How many lawyers practice in Tarrant County?", a: "The State Bar of Texas 2025-26 profile lists 5,986 active attorneys in Tarrant County, including 86 board certified in Personal Injury Trial Law. Its density table shows one attorney for every 376 residents." },
    TX_FAQ.results,
    TX_FAQ.content,
    TX_FAQ.filing,
    { q: "Do Fort Worth campaigns cover the rest of Tarrant County?", a: "Yes. Campaign areas are set to the cities your firm serves, such as Arlington, Grand Prairie, Mansfield, North Richland Hills, Keller and Burleson, and can be kept out of Dallas County if you do not take cases there." },
    { q: "Do you have results from Fort Worth firms?", a: "Not yet published. Our published results include 530 leads in 7 days for a Texas personal injury firm. Past results do not guarantee future results." },
  ],
};

export default function FortWorthLawFirmMarketingPage() {
  return <CityPage c={config} />;
}

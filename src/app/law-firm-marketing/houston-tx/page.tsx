import type { Metadata } from "next";
import Link from "next/link";
import { CityPage, type CityPageConfig } from "@/components/leads/CityPage";
import { pageMeta } from "@/lib/seo";
import { TX, TX_FAQ, TX_RULE_POINTS as P, TX_RULES_SOURCE, txBar } from "@/lib/texas";

const PATH = "/law-firm-marketing/houston-tx";
const A = "font-bold text-purple-700 underline underline-offset-4";
const BAR = txBar(71546);

export const metadata: Metadata = pageMeta({
  title: "Personal Injury Law Firm Marketing in Houston, TX",
  description:
    "Law firm marketing for Houston personal injury firms: Meta ads in your own ad account, State Bar of Texas compliant creative, screened leads and fast intake.",
  path: PATH,
});

const config: CityPageConfig = {
  path: PATH,
  place: "Houston",
  placeType: "City",
  state: "Texas",
  crumbs: [["Law Firm Marketing", "/law-firm-marketing"], ["Texas", "/law-firm-marketing/texas"], ["Houston", PATH]],
  h1: ["Personal Injury", "Law Firm Marketing", "in Houston"],
  intro: (
    <>
      Harris County had 107,472 crashes in 2025, the most of any Texas county, and 25,911 active attorneys, according to TxDOT and the State Bar of Texas. We help Houston personal injury firms reach injured people with Facebook and Instagram ads in <strong className="text-stone-950">your own ad account</strong>, screened and followed up within minutes.
    </>
  ),
  answerQuestion: "How do Houston personal injury firms get cases from Facebook ads?",
  answer:
    "Houston firms run a separate Meta ads campaign for each case type across Harris County and the surrounding counties they serve, name a responsible lawyer and primary practice location in every ad, send clicks to short screening forms, and call back within minutes. Our published campaign for a Texas personal injury firm produced 530 leads in 7 days.",
  rules: {
    source: TX_RULES_SOURCE,
    url: TX.RULES,
    intro:
      "Houston lawyers follow Part VII of the Texas Disciplinary Rules of Professional Conduct, in the edition effective March 7, 2025. In a market this competitive, these are the rules that shape a Houston campaign most. This is a summary, not legal advice.",
    points: [P.disclosures, P.results, P.leads, P.solicitation, P.filing, P.employment],
    note: "See the full statewide picture on our Texas law firm marketing page. Your firm approves and files every ad.",
  },
  market: {
    intro: (
      <>
        TxDOT&apos;s 2025 crash records and the State Bar&apos;s 2025-26 Harris County profile show how much demand and how much competition a Houston firm faces.
      </>
    ),
    facts: [
      { label: "Crashes in Harris County, 2025", value: "107,472", source: "TxDOT crashes and injuries by county", url: TX.COUNTY },
      { label: "Traffic deaths in Harris County, 2025", value: "503", source: "TxDOT crashes and injuries by county", url: TX.COUNTY },
      { label: "Suspected serious injuries, Harris County, 2025", value: "2,630", source: "TxDOT crashes and injuries by county", url: TX.COUNTY },
      { label: "Crashes in the City of Houston, 2025", value: "60,317", source: "TxDOT crashes and injuries, cities and towns", url: TX.CITIES },
      { label: "Active attorneys in Harris County", value: "25,911", source: "State Bar of Texas, 2025-26 Harris County profile", url: BAR },
      { label: "Harris County attorneys certified in PI Trial Law", value: "324", source: "State Bar of Texas, 2025-26 Harris County profile", url: BAR },
    ],
    outro: (
      <>
        Harris County also recorded 5,913 crashes involving a commercial motor vehicle and 3,090 alcohol-related crashes in 2025, so truck and drunk driving cases are worth running as their own campaigns.
      </>
    ),
  },
  caseIntro: (
    <>
      These are the campaigns we build most for Houston firms, each with its own ads and screening. For the full system, see <Link href="/personal-injury-marketing" className={A}>personal injury marketing</Link>.
    </>
  ),
  caseTypes: [
    { title: "Truck accident leads", text: "Commercial vehicle crashes on I-10, I-45, I-69 and the port routes.", href: "/truck-accident-leads" },
    { title: "Car accident leads", text: "Freeway and city-street crashes, screened for fault and injury.", href: "/car-accident-leads" },
    { title: "Workers comp leads", text: "Refinery, construction and industrial injuries, screened for claim status.", href: "/workers-comp-leads" },
    { title: "MVA leads", text: "Rideshare, pedestrian and motorcycle crashes as their own campaigns.", href: "/exclusive-mva-leads" },
  ],
  proofIntro:
    "Our published results include 530 leads in 7 days for a Texas personal injury firm, plus national campaigns with 76 MVA leads in 5 days and 203 MVA leads in 21 days. Past results do not guarantee future results.",
  approach: {
    title: "How we run campaigns for Houston firms",
    paras: [
      "Greater Houston covers several counties. We map your case types to the parts of Harris, Fort Bend, Montgomery, Brazoria and Galveston counties your firm actually takes cases from, and run English and Spanish ads where your intake team can serve both.",
      "With 324 board certified personal injury trial lawyers in Harris County alone, claims about results and expertise must be exact. We keep ads to truthful, verifiable statements, include the responsible lawyer and practice location, and prepare each ad for filing with the State Bar.",
      <>Many Houston firms also want search ads. Google Ads catch people who are already searching for a lawyer, while Facebook and Instagram ads reach injured people before they search. We run <Link href="/google-ads-for-lawyers" className={A}>Google Ads for lawyers</Link> in your own account too; see <Link href="/facebook-ads-vs-google-ads-for-lawyers" className={A}>Facebook ads vs Google Ads for lawyers</Link> for how to split a budget.</>,
      <>Each inquiry is screened, gets an instant reply and is tracked to a signed case. See <Link href="/legal-intake" className={A}>legal intake</Link> or the rest of <Link href="/law-firm-marketing/texas" className={A}>Texas</Link>.</>,
    ],
  },
  nearby: {
    title: "Areas we serve around Houston",
    intro: "Campaigns can cover the city, Harris County or the surrounding counties your firm serves, including:",
    places: ["Pasadena", "Baytown", "Katy", "Humble", "Spring", "Cypress", "Tomball", "Bellaire", "Sugar Land", "Pearland", "The Woodlands", "League City"],
  },
  links: [
    { label: "Texas law firm marketing", href: "/law-firm-marketing/texas" },
    { label: "Dallas law firm marketing", href: "/law-firm-marketing/dallas-tx" },
    { label: "San Antonio law firm marketing", href: "/law-firm-marketing/san-antonio-tx" },
    { label: "Truck accident leads", href: "/truck-accident-leads" },
    { label: "Facebook ads for lawyers", href: "/facebook-ads-for-lawyers" },
    { label: "Personal injury marketing", href: "/personal-injury-marketing" },
  ],
  faqs: [
    { q: "How many crashes happen in Harris County?", a: "TxDOT's 2025 county crash data lists 107,472 crashes and 503 deaths in Harris County, with 2,630 suspected serious injuries. The City of Houston alone recorded 60,317 crashes." },
    { q: "How many lawyers practice in Harris County?", a: "The State Bar of Texas 2025-26 profile lists 25,911 active attorneys in Harris County, including 324 board certified in Personal Injury Trial Law." },
    TX_FAQ.filing,
    TX_FAQ.content,
    TX_FAQ.leads,
    { q: "Do you run Google Ads for Houston personal injury firms?", a: "Yes. We run Google Ads in your firm's own account, alongside or instead of Facebook and Instagram ads. Search ads reach people already looking for a lawyer, and social ads reach injured people before they search. Both are judged on cost per signed case." },
    { q: "Do you have results from Texas firms?", a: "Yes. Our published results include 530 leads in 7 days for a Texas personal injury firm. Past results do not guarantee future results." },
  ],
};

export default function HoustonLawFirmMarketingPage() {
  return <CityPage c={config} />;
}

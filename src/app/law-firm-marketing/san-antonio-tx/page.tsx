import type { Metadata } from "next";
import Link from "next/link";
import { CityPage, type CityPageConfig } from "@/components/leads/CityPage";
import { pageMeta } from "@/lib/seo";
import { TX, TX_FAQ, TX_RULE_POINTS as P, TX_RULES_SOURCE, txBar } from "@/lib/texas";

const PATH = "/law-firm-marketing/san-antonio-tx";
const A = "font-bold text-purple-700 underline underline-offset-4";

export const metadata: Metadata = pageMeta({
  title: "Law Firm Marketing in San Antonio, TX | Scale With Ads",
  description:
    "Law firm marketing for San Antonio personal injury firms: Meta ads in English and Spanish in your own ad account, State Bar of Texas compliant, with fast intake.",
  path: PATH,
});

const config: CityPageConfig = {
  path: PATH,
  place: "San Antonio",
  placeType: "City",
  state: "Texas",
  crumbs: [["Law Firm Marketing", "/law-firm-marketing"], ["Texas", "/law-firm-marketing/texas"], ["San Antonio", PATH]],
  h1: ["", "Law Firm Marketing", "in San Antonio"],
  intro: (
    <>
      Bexar County had 46,744 crashes in 2025, including 17,023 involving a distracted driver, according to TxDOT. We help San Antonio personal injury firms reach injured people with Facebook and Instagram ads in <strong className="text-stone-950">your own ad account</strong>, in English and Spanish, screened and followed up within minutes.
    </>
  ),
  answerQuestion: "How do San Antonio personal injury firms get cases from Facebook ads?",
  answer:
    "San Antonio firms run a separate Meta ads campaign for each case type across Bexar County and nearby counties, in English and Spanish where intake can serve both, name a responsible lawyer and primary practice location in every ad, and call back within minutes. Our published campaign for a Texas personal injury firm produced 530 leads in 7 days.",
  rules: {
    source: TX_RULES_SOURCE,
    url: TX.RULES,
    intro:
      "San Antonio lawyers follow Part VII of the Texas Disciplinary Rules of Professional Conduct, in the edition effective March 7, 2025. The same rules apply to ads in English and Spanish. This is a summary, not legal advice.",
    points: [P.disclosures, P.misleading, P.solicitation, P.leads, P.filing, P.results],
    note: "See the full statewide picture on our Texas law firm marketing page. Your firm approves and files every ad, in each language it runs.",
  },
  market: {
    intro: (
      <>
        TxDOT&apos;s 2025 crash records and the State Bar&apos;s 2025-26 Bexar County profile show the demand in San Antonio, and a market with fewer lawyers per resident than Houston or Dallas.
      </>
    ),
    facts: [
      { label: "Crashes in Bexar County, 2025", value: "46,744", source: "TxDOT crashes and injuries by county", url: TX.COUNTY },
      { label: "Traffic deaths in Bexar County, 2025", value: "190", source: "TxDOT crashes and injuries by county", url: TX.COUNTY },
      { label: "Suspected minor injuries, Bexar County, 2025", value: "9,470", source: "TxDOT crashes and injuries by county", url: TX.COUNTY },
      { label: "Crashes in the City of San Antonio, 2025", value: "37,299", source: "TxDOT crashes and injuries, cities and towns", url: TX.CITIES },
      { label: "Distracted driver crashes, Bexar County, 2025", value: "17,023", source: "TxDOT distracted driver crashes by county", url: TX.DISTRACTED },
      { label: "Active attorneys in Bexar County", value: "6,704", source: "State Bar of Texas, 2025-26 Bexar County profile", url: txBar(71541) },
    ],
    outro: (
      <>
        Bexar County&apos;s 17,023 distracted driver crashes were more than Harris County (8,848) and Dallas County (5,587) combined in the same TxDOT table. The county has one attorney for every 322 residents, against 1 to 150 in Dallas County.
      </>
    ),
  },
  caseIntro: (
    <>
      These are the campaigns we build most for San Antonio firms, each with its own ads and screening. For the full system, see <Link href="/personal-injury-marketing" className={A}>personal injury marketing</Link>.
    </>
  ),
  caseTypes: [
    { title: "Car accident leads", text: "Distracted driving, highway and city-street crashes, screened for fault and injury.", href: "/car-accident-leads" },
    { title: "Truck accident leads", text: "Commercial vehicle crashes on I-35, I-10 and Loop 410.", href: "/truck-accident-leads" },
    { title: "Motorcycle accident leads", text: "Rider injury inquiries screened before intake.", href: "/motorcycle-accident-leads" },
    { title: "Workers comp leads", text: "Workers hurt on the job, screened for reporting and claim status.", href: "/workers-comp-leads" },
  ],
  proofIntro:
    "Our published results include 530 leads in 7 days for a Texas personal injury firm, plus national campaigns with 76 MVA leads in 5 days and 203 MVA leads in 21 days. Past results do not guarantee future results.",
  approach: {
    title: "How we run campaigns for San Antonio firms",
    paras: [
      "Many San Antonio firms serve clients in both English and Spanish. Where your intake team can handle both, we run separate ads and forms in each language, each with the responsible lawyer and practice location, so nobody lands on a page they cannot read.",
      "We set campaign areas to Bexar County and the nearby cities your firm serves, such as New Braunfels, Schertz, Boerne and Seguin, and split distracted driving, truck and motorcycle cases into their own campaigns.",
      <>Each inquiry is screened, gets an instant reply and is tracked to a signed case. See <Link href="/legal-intake" className={A}>legal intake</Link> or the rest of <Link href="/law-firm-marketing/texas" className={A}>Texas</Link>.</>,
    ],
  },
  nearby: {
    title: "Areas we serve around San Antonio",
    intro: "Campaigns can cover the city, Bexar County or the surrounding counties your firm serves, including:",
    places: ["Alamo Heights", "Leon Valley", "Live Oak", "Converse", "Universal City", "Kirby", "Helotes", "Schertz", "Selma", "New Braunfels", "Boerne", "Seguin"],
  },
  links: [
    { label: "Texas law firm marketing", href: "/law-firm-marketing/texas" },
    { label: "Houston law firm marketing", href: "/law-firm-marketing/houston-tx" },
    { label: "Dallas law firm marketing", href: "/law-firm-marketing/dallas-tx" },
    { label: "Car accident leads", href: "/car-accident-leads" },
    { label: "Facebook ads for lawyers", href: "/facebook-ads-for-lawyers" },
    { label: "Personal injury marketing", href: "/personal-injury-marketing" },
  ],
  faqs: [
    { q: "How many crashes happen in Bexar County?", a: "TxDOT's 2025 county crash data lists 46,744 crashes and 190 deaths in Bexar County. The City of San Antonio alone recorded 37,299 crashes." },
    { q: "Is distracted driving a big factor in San Antonio crashes?", a: "TxDOT counted 17,023 distracted driver crashes in Bexar County in 2025, out of 86,940 statewide. That is more than Harris County (8,848) and Dallas County (5,587) combined." },
    { q: "Can San Antonio firms run ads in Spanish?", a: "Yes. The same Texas rules apply in any language: each ad must be truthful, name a responsible lawyer and primary practice location, and be filed with the State Bar when it is not exempt." },
    TX_FAQ.leads,
    TX_FAQ.filing,
    { q: "Do you have results from Texas firms?", a: "Yes. Our published results include 530 leads in 7 days for a Texas personal injury firm. Past results do not guarantee future results." },
  ],
};

export default function SanAntonioLawFirmMarketingPage() {
  return <CityPage c={config} />;
}

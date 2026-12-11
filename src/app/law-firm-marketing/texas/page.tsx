import type { Metadata } from "next";
import Link from "next/link";
import { CityPage, type CityPageConfig } from "@/components/leads/CityPage";
import { pageMeta } from "@/lib/seo";
import { TX, TX_FAQ, TX_RULE_POINTS as P, TX_RULES_SOURCE, txBar } from "@/lib/texas";

const PATH = "/law-firm-marketing/texas";
const A = "font-bold text-purple-700 underline underline-offset-4";

export const metadata: Metadata = pageMeta({
  title: "Law Firm Marketing in Texas | Scale With Ads",
  description:
    "Law firm marketing for Texas personal injury firms: Meta ads in your own ad account, built around State Bar of Texas advertising rules, filing and 2025 TxDOT crash data.",
  path: PATH,
});

const config: CityPageConfig = {
  path: PATH,
  place: "Texas",
  placeType: "State",
  crumbs: [["Law Firm Marketing", "/law-firm-marketing"], ["Texas", PATH]],
  h1: ["", "Law Firm Marketing", "in Texas"],
  intro: (
    <>
      TxDOT counted 538,860 reportable crashes in Texas in 2025, one every 59 seconds, and the State Bar lists 118,430 active attorneys. We help Texas personal injury firms reach injured people with Facebook and Instagram ads in <strong className="text-stone-950">your own ad account</strong>, filed and written to State Bar of Texas rules.
    </>
  ),
  answerQuestion: "How do Texas personal injury firms get cases from Facebook ads?",
  answer:
    "Texas firms run a separate Meta ads campaign for each case type in the metro areas they serve, name a responsible lawyer and primary practice location in every ad, file non-exempt ads with the State Bar within 10 days of first use, screen every inquiry and call back within minutes. Our published campaign for a Texas personal injury firm produced 530 leads in 7 days.",
  rules: {
    source: TX_RULES_SOURCE,
    url: TX.RULES,
    intro:
      "Texas lawyer advertising is governed by Part VII of the Texas Disciplinary Rules of Professional Conduct, Rules 7.01 to 7.06, in the edition effective March 7, 2025. These are the points every Texas campaign we run is built around. This is a summary, not legal advice; your firm should review its ads against the full rules.",
    points: [P.misleading, P.disclosures, P.results, P.solicitation, P.leads, P.filing],
    note: "We found no 30-day waiting period for personal injury solicitations in Part VII, unlike Florida, but other Texas law was not reviewed here. Your firm approves and files every ad.",
  },
  market: {
    intro: (
      <>
        TxDOT&apos;s 2025 crash records, with data as of April 7, 2026, and the State Bar&apos;s 2025-26 attorney profiles show the size of the Texas injury market and of the competition.
      </>
    ),
    facts: [
      { label: "Reportable crashes in Texas, 2025", value: "538,860", source: "TxDOT crashes and injuries by county", url: TX.COUNTY },
      { label: "People injured in Texas crashes, 2025", value: "244,534", source: "TxDOT Texas crash facts 2025", url: TX.FACTS },
      { label: "Traffic deaths in Texas, 2025", value: "3,769", source: "TxDOT Texas crash facts 2025", url: TX.FACTS },
      { label: "How often a reportable crash happened, 2025", value: "Every 59 seconds", source: "TxDOT Texas crash facts 2025", url: TX.FACTS },
      { label: "Active State Bar of Texas attorneys", value: "118,430", source: "State Bar of Texas, 2025-26 profile", url: txBar(70623) },
      { label: "Board certified in Personal Injury Trial Law", value: "1,225", source: "State Bar of Texas, 2025-26 profile", url: txBar(71546) },
    ],
    outro: (
      <>
        Deaths fell 9.38% from 4,159 in 2024, but TxDOT still estimates the economic loss from Texas crashes in 2025 at $54.2 billion. Harris, Dallas and Bexar counties alone recorded more than 198,000 crashes.
      </>
    ),
  },
  caseIntro: (
    <>
      These are the campaigns we build most for Texas firms, each with its own ads and screening. For the full system, see <Link href="/personal-injury-marketing" className={A}>personal injury marketing</Link>.
    </>
  ),
  caseTypes: [
    { title: "Car accident leads", text: "Highway, intersection and city-street crashes, screened for fault and injury.", href: "/car-accident-leads" },
    { title: "Truck accident leads", text: "Commercial vehicle crashes on Texas freight corridors.", href: "/truck-accident-leads" },
    { title: "Motorcycle accident leads", text: "Rider injury inquiries screened before intake.", href: "/motorcycle-accident-leads" },
    { title: "Workers comp leads", text: "Workers hurt on the job, screened for reporting and claim status.", href: "/workers-comp-leads" },
  ],
  proofIntro:
    "Our published results include 530 leads in 7 days for a Texas personal injury firm, plus national campaigns with 76 MVA leads in 5 days and 203 MVA leads in 21 days. Past results do not guarantee future results.",
  approach: {
    title: "How we run campaigns for Texas firms",
    paras: [
      "Texas is several large markets, not one. We plan campaigns around the metro areas and counties your firm actually serves, whether that is Houston, Dallas-Fort Worth, San Antonio, Austin or the Rio Grande Valley, so budget follows your intake.",
      "Every ad names a responsible lawyer and primary practice location, states whether clients pay costs if fees are mentioned, and is ready for your firm to file with the Advertising Review Committee within 10 days of first use. Our role is advertising in your own account, not referrals.",
      <>Each inquiry is screened, gets an instant reply and is tracked to a signed case. See <Link href="/legal-intake" className={A}>legal intake</Link> and <Link href="/facebook-ads-for-lawyers" className={A}>Facebook ads for lawyers</Link>.</>,
    ],
  },
  nearby: {
    title: "Texas markets we cover",
    intro: "Campaigns can cover the whole state or the metro areas where your firm takes cases, including:",
    places: ["Houston", "Dallas", "Fort Worth", "San Antonio", "Austin", "El Paso", "Arlington", "Corpus Christi", "Plano", "Laredo", "Lubbock", "McAllen"],
  },
  links: [
    { label: "Houston law firm marketing", href: "/law-firm-marketing/houston-tx" },
    { label: "Dallas law firm marketing", href: "/law-firm-marketing/dallas-tx" },
    { label: "San Antonio law firm marketing", href: "/law-firm-marketing/san-antonio-tx" },
    { label: "Truck accident leads", href: "/truck-accident-leads" },
    { label: "Personal injury marketing", href: "/personal-injury-marketing" },
    { label: "Law firm marketing (national)", href: "/law-firm-marketing" },
  ],
  faqs: [
    TX_FAQ.filing,
    TX_FAQ.content,
    TX_FAQ.leads,
    TX_FAQ.results,
    { q: "How many crashes happen in Texas each year?", a: "TxDOT counted 538,860 reportable crashes in Texas in 2025, with 3,769 deaths and 244,534 people injured. That is one reportable crash every 59 seconds." },
    { q: "Do you have results from Texas firms?", a: "Yes. Our published results include 530 leads in 7 days for a Texas personal injury firm. Past results do not guarantee future results." },
  ],
};

export default function TexasLawFirmMarketingPage() {
  return <CityPage c={config} />;
}

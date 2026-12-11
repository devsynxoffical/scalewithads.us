import type { Metadata } from "next";
import Link from "next/link";
import { CityPage, type CityPageConfig } from "@/components/leads/CityPage";
import { pageMeta } from "@/lib/seo";

const PATH = "/law-firm-marketing/san-diego-ca";
const A = "font-bold text-purple-700 underline underline-offset-4";
const RULES = "https://www.calbar.ca.gov/sites/default/files/portals/0/documents/rules/Rules-of-Professional-Conduct-7.pdf";
const RANK = "https://www.ots.ca.gov/media-and-research/crash-rankings-results/?wpv-wpcf-year=2023&wpv-wpcf-city_county=San%20Diego%20County&submit=Submit";
const OTS = "https://www.ots.ca.gov/wp-content/uploads/sites/67/2026/11/CA-Triennial-HSP-2027-2029_FINAL_Remediated.pdf";

export const metadata: Metadata = pageMeta({
  title: "Law Firm Marketing in San Diego, CA | Scale With Ads",
  description:
    "Law firm marketing for San Diego personal injury firms: Meta ads in your own ad account, written to California advertising rules, with screened leads and fast intake.",
  path: PATH,
});

const config: CityPageConfig = {
  path: PATH,
  place: "San Diego",
  placeType: "City",
  state: "California",
  crumbs: [["Law Firm Marketing", "/law-firm-marketing"], ["California", "/law-firm-marketing/california"], ["San Diego", PATH]],
  h1: ["", "Law Firm Marketing", "in San Diego"],
  intro: (
    <>
      San Diego County ranked first of California&apos;s 58 counties for motorcycle crash victims in 2023, with 1,693 killed and injured, according to the Office of Traffic Safety. We help San Diego personal injury firms reach injured people with Facebook and Instagram ads in <strong className="text-stone-950">your own ad account</strong>, screened and followed up within minutes.
    </>
  ),
  answerQuestion: "How do San Diego personal injury firms get cases from Facebook ads?",
  answer:
    "San Diego firms run a separate Meta ads campaign for each case type across the county, from the city to North County and the South Bay, keep every ad truthful under California Rule 7.1, say whether clients pay costs when fees are mentioned, and call back within minutes. Our published national campaigns ran at $17.13 to $26.93 per lead.",
  rules: {
    source: "State Bar of California, Rules of Professional Conduct, Chapter 7",
    url: RULES,
    intro:
      "San Diego lawyers follow the same California Rules 7.1 to 7.5 as the rest of the state. Our California page explains them in full; these are the ones that come up most in a San Diego campaign. This is a summary, not legal advice.",
    points: [
      { rule: "Rule 7.1: no false or misleading claims", text: "Ads must not be false or misleading, and an express guarantee of the result of a particular representation is treated as misleading.", url: RULES },
      { rule: "Rule 7.1, Comment [3]: \"no fee without recovery\"", text: "Any ad stating or implying \"no fee without recovery\" is misleading unless it expressly says whether the client will be liable for costs.", url: RULES },
      { rule: "Rule 7.1, Comment [5]: Spanish and other languages", text: "Do not imply that the lawyer can provide services in another language unless they can, or the ad states, in that language, the job title of the person who speaks it.", url: RULES },
      { rule: "Rule 7.2(c): naming who is responsible", text: "Any advertisement must include the name and address of at least one lawyer or law firm responsible for its content.", url: RULES },
      { rule: "Rule 7.2(b): paying for recommendations", text: "No paying anyone to recommend the lawyer, except listed exceptions such as reasonable advertising costs and qualified lawyer referral services.", url: RULES },
      { rule: "Rule 7.3: solicitation", text: "Ads to the general public are not solicitations, but solicitation of anyone who has said they do not want it, or that involves coercion or harassment, is barred.", url: RULES },
    ],
    note: "See our California page for the full set of rules. Your firm approves every ad and landing page before launch.",
  },
  market: {
    intro: (
      <>
        The Office of Traffic Safety&apos;s crash rankings for 2023, the latest year it offers, use SWITRS data and rank each county out of 58, where 1 is the highest. Figures are victims killed and injured unless noted.
      </>
    ),
    facts: [
      { label: "Victims killed and injured, San Diego County, 2023", value: "18,773", source: "California OTS crash rankings", url: RANK },
      { label: "Motorcycle victims killed and injured (rank 1 of 58)", value: "1,693", source: "California OTS crash rankings", url: RANK },
      { label: "Alcohol-involved victims killed and injured, 2023", value: "2,827", source: "California OTS crash rankings", url: RANK },
      { label: "Pedestrians killed and injured, 2023", value: "1,122", source: "California OTS crash rankings", url: RANK },
      { label: "Bicyclists killed and injured, 2023", value: "893", source: "California OTS crash rankings", url: RANK },
      { label: "Speed-related fatal and injury crashes, 2023", value: "4,133", source: "California OTS crash rankings", url: RANK },
    ],
    outro: (
      <>
        The OTS <a href={OTS} className={A} target="_blank" rel="noopener noreferrer">2027 to 2029 Highway Safety Plan</a> lists San Diego among the five California counties with the most traffic deaths in 2024, and second only to Los Angeles for serious injuries. More than 40 motorcyclists were killed in the county that year.
      </>
    ),
  },
  caseIntro: (
    <>
      These are the campaigns we build most for San Diego firms, each with its own ads and screening. For the full system, see <Link href="/personal-injury-marketing" className={A}>personal injury marketing</Link>.
    </>
  ),
  caseTypes: [
    { title: "Motorcycle accident leads", text: "Rider injury inquiries, a top campaign in the county with the most motorcycle victims.", href: "/motorcycle-accident-leads" },
    { title: "Car accident leads", text: "Freeway and city-street crashes, screened for fault and injury.", href: "/car-accident-leads" },
    { title: "MVA leads", text: "Pedestrian, bicycle and rideshare crashes as their own campaigns.", href: "/exclusive-mva-leads" },
    { title: "Truck accident leads", text: "Commercial vehicle crashes on I-5, I-15 and I-805.", href: "/truck-accident-leads" },
  ],
  proofIntro:
    "These published results are national, not from San Diego: 530 leads in 7 days for a Texas personal injury firm, 76 MVA leads in 5 days and 203 MVA leads in 21 days. Past results do not guarantee future results.",
  approach: {
    title: "How we run campaigns for San Diego firms",
    paras: [
      "With the most motorcycle victims of any California county, San Diego firms that take these cases should run them as a dedicated campaign, with rider-focused ads and screening questions, separate from general car accident ads.",
      "We set campaign areas to the parts of the county your firm serves, from downtown and Chula Vista to Oceanside, Escondido and El Cajon, and run Spanish ads only where your team can serve Spanish-speaking clients.",
      <>Each inquiry is screened, gets an instant reply and is tracked to a signed case. See <Link href="/legal-intake" className={A}>legal intake</Link> or the rest of <Link href="/law-firm-marketing/california" className={A}>California</Link>.</>,
    ],
  },
  nearby: {
    title: "Areas we serve around San Diego",
    intro: "Campaigns can cover the city, San Diego County or the areas your firm serves, including:",
    places: ["Chula Vista", "Oceanside", "Escondido", "Carlsbad", "El Cajon", "Vista", "San Marcos", "Encinitas", "National City", "La Mesa", "Santee", "Poway"],
  },
  links: [
    { label: "California law firm marketing", href: "/law-firm-marketing/california" },
    { label: "Los Angeles law firm marketing", href: "/law-firm-marketing/los-angeles-ca" },
    { label: "Motorcycle accident leads", href: "/motorcycle-accident-leads" },
    { label: "Facebook ads for lawyers", href: "/facebook-ads-for-lawyers" },
    { label: "Personal injury marketing", href: "/personal-injury-marketing" },
    { label: "Legal intake", href: "/legal-intake" },
  ],
  faqs: [
    { q: "How many people were hurt in San Diego County crashes?", a: "California Office of Traffic Safety crash rankings for 2023 count 18,773 victims killed and injured in San Diego County crashes. That includes 1,693 motorcycle victims, 1,122 pedestrians and 893 bicyclists." },
    { q: "Is San Diego County a high-risk area for motorcycle crashes?", a: "Yes. In the Office of Traffic Safety's 2023 rankings, San Diego County ranked 1 out of 58 counties for motorcycle victims killed and injured, with 1,693. OTS says more than 40 motorcyclists were killed in the county in 2024." },
    { q: "Which advertising rules apply to San Diego personal injury firms?", a: "San Diego lawyers follow California Rules of Professional Conduct 7.1 to 7.5. Ads must not be false or misleading, must name at least one responsible lawyer or firm, and a \"no fee without recovery\" claim must say whether the client pays costs." },
    { q: "Can San Diego firms run ads in Spanish?", a: "Yes, if the firm can actually serve clients in Spanish. Comment [5] to Rule 7.1 says an ad must not imply services in another language unless the lawyer can provide them, or the ad states the job title of the person who speaks it." },
    { q: "Do you have results from San Diego firms?", a: "Not yet published. Our published legal results are national campaigns, including 530 leads in 7 days for a Texas personal injury firm." },
  ],
};

export default function SanDiegoLawFirmMarketingPage() {
  return <CityPage c={config} />;
}

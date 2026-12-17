import type { Metadata } from "next";
import Link from "next/link";
import { CityPage, type CityPageConfig } from "@/components/leads/CityPage";
import { pageMeta } from "@/lib/seo";

const PATH = "/law-firm-marketing/california";
const A = "font-bold text-purple-700 underline underline-offset-4";
const RULES = "https://www.calbar.ca.gov/sites/default/files/portals/0/documents/rules/Rules-of-Professional-Conduct-7.pdf";
const SOCIAL = "https://www.calbar.ca.gov/sites/default/files/2025-11/CAL%202012-186%20%2812-21-12%29.pdf";
const OTS = "https://www.ots.ca.gov/wp-content/uploads/sites/67/2026/11/CA-Triennial-HSP-2027-2029_FINAL_Remediated.pdf";
const BAR = "https://www.calbar.ca.gov/About-Us/Our-Mission/Protecting-the-Public/Reports/historic-attorney-demographics";

export const metadata: Metadata = pageMeta({
  title: "Personal Injury Law Firm Marketing in California",
  description:
    "Law firm marketing for California personal injury firms: Meta ads in your own ad account, written to California Rules 7.1 to 7.5, with 2024 crash data.",
  path: PATH,
});

const config: CityPageConfig = {
  path: PATH,
  place: "California",
  placeType: "State",
  crumbs: [["Law Firm Marketing", "/law-firm-marketing"], ["California", PATH]],
  h1: ["Personal Injury", "Law Firm Marketing", "in California"],
  intro: (
    <>
      3,876 people were killed on California roads in 2024, about 11 a day, with about 46 more seriously injured every day, according to the state Office of Traffic Safety. We help California personal injury firms reach injured people with Facebook and Instagram ads in <strong className="text-stone-950">your own ad account</strong>, written to the State Bar&apos;s advertising rules.
    </>
  ),
  answerQuestion: "Can a California law firm advertise \"no fee unless we win\"?",
  answer:
    "Only with a cost disclosure. Comment [3] to California Rule of Professional Conduct 7.1 says any communication that states or implies \"no fee without recovery\" is misleading unless it also expressly says whether the client will be liable for costs. We build that wording into every California ad and landing page that mentions fees.",
  rules: {
    source: "State Bar of California, Rules of Professional Conduct, Chapter 7",
    url: RULES,
    intro:
      "California lawyer advertising is governed by Rules 7.1 to 7.5 of the Rules of Professional Conduct, effective November 1, 2018. Our Los Angeles page covers the core rules; these are the other points every California campaign we run is built around. This is a summary, not legal advice.",
    points: [
      { rule: "Rule 7.1, Comment [2]: no guarantees", text: "An express guarantee or warranty of the result of a particular representation is a false or misleading communication.", url: RULES },
      { rule: "Rule 7.1, Comment [3]: \"no fee without recovery\"", text: "Any communication stating or implying \"no fee without recovery\" is misleading unless it expressly says whether the client will be liable for costs.", url: RULES },
      { rule: "Rule 7.1, Comment [5]: language claims", text: "Do not state or imply that the lawyer can provide services in another language unless they can, or the ad states, in that language, the job title of the person who speaks it.", url: RULES },
      { rule: "Rule 7.2(b): paying for recommendations", text: "No paying anyone to recommend the lawyer, except listed exceptions such as reasonable advertising costs and qualified lawyer referral services. Paying marketing vendors and website designers is permitted.", url: RULES },
      { rule: "Rule 7.3(b): unwanted or coercive solicitation", text: "No solicitation, even written or electronic, of someone who has said they do not want it, or that involves intrusion, coercion, duress or harassment. Ads to the general public are not solicitations.", url: RULES },
      { rule: "Formal Opinion 2012-186: social media", text: "Posts on social media are covered by the advertising rules when they are a communication about the lawyer's services, and the rules are not relaxed just because compliance is more awkward there.", url: SOCIAL },
      { rule: "Rule 7.5: firm and trade names", text: "Firm names, trade names, logos, URLs and signature blocks must not mislead or imply a link to a government agency or a public or charitable legal services organization.", url: RULES },
    ],
    note: "Facebook and Instagram ads get the same review as any other ad. Your firm approves every ad and landing page before launch.",
  },
  market: {
    intro: (
      <>
        The California Office of Traffic Safety&apos;s 2027 to 2029 Highway Safety Plan, published in November 2026, uses federal fatality data for 2024. The State Bar describes the size of the profession.
      </>
    ),
    facts: [
      { label: "People killed in California crashes, 2024", value: "3,876", source: "California OTS, Highway Safety Plan 2027 to 2029", url: OTS },
      { label: "Serious injury crashes, 2024 (preliminary)", value: "14,268", source: "California OTS, Highway Safety Plan 2027 to 2029", url: OTS },
      { label: "Pedestrians killed, 2024", value: "1,090", source: "California OTS, Highway Safety Plan 2027 to 2029", url: OTS },
      { label: "Deaths in alcohol-involved crashes, 2024", value: "1,311", source: "California OTS, Highway Safety Plan 2027 to 2029", url: OTS },
      { label: "Deaths in speed-related crashes, 2024", value: "1,139", source: "California OTS, Highway Safety Plan 2027 to 2029", url: OTS },
      { label: "Licensed attorneys on active status", value: "200,000+", source: "State Bar of California", url: BAR },
    ],
    outro: (
      <>
        Deaths fell 7.0 percent from 2023, but distracted driving deaths rose 23.5 percent to 200, and California accounts for about 10 percent of the nation&apos;s traffic fatalities. The State Bar licenses more than 300,000 attorneys in all.
      </>
    ),
  },
  caseIntro: (
    <>
      These are the campaigns we build most for California firms, each with its own ads and screening. For the full system, see <Link href="/personal-injury-marketing" className={A}>personal injury marketing</Link>.
    </>
  ),
  caseTypes: [
    { title: "Car accident leads", text: "Freeway and city-street crashes, screened for fault and injury.", href: "/car-accident-leads" },
    { title: "Motorcycle accident leads", text: "Rider injury inquiries screened before intake.", href: "/motorcycle-accident-leads" },
    { title: "MVA leads", text: "Pedestrian, rideshare and truck crashes as their own campaigns.", href: "/exclusive-mva-leads" },
    { title: "Workers comp leads", text: "Workers hurt on the job, screened for reporting and claim status.", href: "/workers-comp-leads" },
  ],
  proofIntro:
    "These published results are national, not from California: 530 leads in 7 days for a Texas personal injury firm, 76 MVA leads in 5 days and 203 MVA leads in 21 days. Past results do not guarantee future results.",
  approach: {
    title: "How we run campaigns for California firms",
    paras: [
      "California is several very different markets. We plan campaigns around the regions your firm actually serves, whether that is Los Angeles, the Inland Empire, San Diego, the Bay Area or the Central Valley, and split pedestrian, motorcycle and car crash cases into their own campaigns.",
      "Fee wording always says whether clients pay costs, Spanish or other language ads run only where your team can serve that language, and our role is paid advertising in your own account, which Rule 7.2 permits.",
      <>Each inquiry is screened, gets an instant reply and is tracked to a signed case. See <Link href="/legal-intake" className={A}>legal intake</Link> and <Link href="/facebook-ads-for-lawyers" className={A}>Facebook ads for lawyers</Link>.</>,
    ],
  },
  nearby: {
    title: "California markets we cover",
    intro: "Campaigns can cover the whole state or the regions where your firm takes cases, including:",
    places: ["Los Angeles", "San Diego", "San Jose", "San Francisco", "Oakland", "Sacramento", "Fresno", "Bakersfield", "Long Beach", "Orange County", "Riverside", "San Bernardino"],
  },
  links: [
    { label: "Los Angeles law firm marketing", href: "/law-firm-marketing/los-angeles-ca" },
    { label: "San Diego law firm marketing", href: "/law-firm-marketing/san-diego-ca" },
    { label: "Motorcycle accident leads", href: "/motorcycle-accident-leads" },
    { label: "Facebook ads for lawyers", href: "/facebook-ads-for-lawyers" },
    { label: "Personal injury marketing", href: "/personal-injury-marketing" },
    { label: "Law firm marketing (national)", href: "/law-firm-marketing" },
  ],
  faqs: [
    { q: "How many people died on California roads in 2024?", a: "The California Office of Traffic Safety reports that 3,876 people were killed in crashes on California roads in 2024, a 7.0 percent decrease from 2023. That is roughly 11 deaths a day, alongside about 46 people seriously injured every day." },
    { q: "Can a California law firm advertise \"no fee unless we win\"?", a: "Only with care. Comment [3] to Rule 7.1 says any communication that states or implies \"no fee without recovery\" is misleading unless it also expressly discloses whether the client will be liable for costs." },
    { q: "Can a California law firm pay a marketing agency for advertising?", a: "Rule 7.2(b) bars paying anyone to recommend a lawyer, with exceptions. A lawyer may pay the reasonable costs of permitted advertising, and Comment [3] says lawyers may pay vendors who provide marketing services." },
    { q: "Do California's advertising rules apply to Facebook and Instagram?", a: "Yes, when the content is a communication about the lawyer's services. State Bar Formal Opinion 2012-186 says the advertising rules are not relaxed on social media. The opinion interprets the former rule 1-400." },
    { q: "How many lawyers are licensed in California?", a: "The State Bar of California says it licenses more than 300,000 attorneys, with more than 200,000 on active status." },
    { q: "Do you have results from California firms?", a: "Not yet published. Our published legal results are national campaigns, including 530 leads in 7 days for a Texas personal injury firm." },
  ],
};

export default function CaliforniaLawFirmMarketingPage() {
  return <CityPage c={config} />;
}

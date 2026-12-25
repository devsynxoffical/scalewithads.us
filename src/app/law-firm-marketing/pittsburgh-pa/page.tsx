import type { Metadata } from "next";
import Link from "next/link";
import { CityPage, type CityPageConfig } from "@/components/leads/CityPage";
import { pageMeta } from "@/lib/seo";

const PATH = "/law-firm-marketing/pittsburgh-pa";
const A = "font-bold text-purple-700 underline underline-offset-4";
const RULES = "https://www.padisciplinaryboard.org/for-attorneys/rules/rule/3/the-rules-of-professional-conduct";
const REPORT = "https://www.padisciplinaryboard.org/Storage/media/pdfs/20260319/145428-2025annualreport.pdf";

export const metadata: Metadata = pageMeta({
  title: "Personal Injury Law Firm Marketing in Pittsburgh and Western PA",
  description:
    "Lawyer marketing for Pittsburgh and Western PA personal injury firms: Meta ads in your own account, written to Pennsylvania ad rules, with screened leads.",
  path: PATH,
});

const config: CityPageConfig = {
  path: PATH,
  place: "Pittsburgh",
  placeType: "City",
  state: "Pennsylvania",
  crumbs: [["Law Firm Marketing", "/law-firm-marketing"], ["Pittsburgh", PATH]],
  h1: ["Personal Injury", "Law Firm Marketing", "in Pittsburgh"],
  intro: (
    <>
      Allegheny County has 8,688 active attorneys, the second most in Pennsylvania after Philadelphia, according to the state&apos;s Disciplinary Board. We help Pittsburgh personal injury firms reach injured people across Western Pennsylvania with Facebook and Instagram ads in <strong className="text-stone-950">your own ad account</strong>, screened and followed up within minutes.
    </>
  ),
  answerQuestion: "How do Pittsburgh personal injury firms get cases from Facebook ads?",
  answer:
    "Pittsburgh firms run a separate Meta ads campaign for each case type they actually handle, across Allegheny and the surrounding counties, include a responsible lawyer's name and contact information in every ad, send clicks to short screening forms and call back within minutes. Our published national campaigns ran at $17.13 to $26.93 per lead.",
  rules: {
    source: "Disciplinary Board of the Supreme Court of Pennsylvania, Rules of Professional Conduct",
    url: RULES,
    intro:
      "Pennsylvania's advertising rules sit in Rules 7.1 to 7.3; Rules 7.4 and 7.5 are reserved. Our Philadelphia page covers endorsements, fee advertising and specialty claims. These are the other points that shape a Pittsburgh campaign. This is a summary, not legal advice.",
    points: [
      { rule: "Rule 7.2(b) comment: lead generators", text: "A lawyer may pay for leads only if the lead generator does not recommend the lawyer, does not imply the referral is unpaid, and does not claim to have analyzed the person's legal problem.", url: RULES },
      { rule: "Rule 7.2(j): advertise what you handle", text: "A firm may not advertise a practice limited to certain cases unless they are a principal part of its practice, and may not advertise as a pretext to refer cases to other lawyers.", url: RULES },
      { rule: "Rule 7.2(i): shared ad costs", text: "If a lawyer helps pay for another firm's or a for-profit entity's ad, including through a cooperative, the ad must name each paying firm, its principal office address and how referrals are made.", url: RULES },
      { rule: "Rule 7.2(f): no fake lawyers or firms", text: "A non-lawyer may not portray a lawyer, and a fictitious entity may not be shown as a law firm. Non-client portrayals and re-enactments must be disclosed as dramatizations.", url: RULES },
      { rule: "Rule 7.2 comment: contact details", text: "Every communication must include the name and contact information of at least one responsible lawyer or firm: a website, phone number, email address or physical office.", url: RULES },
      { rule: "Rule 7.3 comment: general ads are not solicitation", text: "A communication aimed at the general public, such as an Internet banner ad or website, is not a solicitation, and neither is a reply to a request for information. Text messages count as live contact.", url: RULES },
    ],
    note: "Because Pennsylvania treats text messages as live person-to-person contact, our follow-up texts only go to people who asked to be contacted through your form. Your firm approves every ad before launch.",
  },
  market: {
    intro: (
      <>
        The Disciplinary Board&apos;s 2025 Annual Report shows how concentrated Pennsylvania&apos;s legal market is in its two biggest counties. Allegheny County crash figures could not be confirmed from PennDOT for this page, so we have left them out rather than estimate.
      </>
    ),
    facts: [
      { label: "Active attorneys in Allegheny County", value: "8,688", source: "PA Disciplinary Board, 2025 Annual Report", url: REPORT },
      { label: "Active attorneys in Philadelphia County", value: "13,617", source: "PA Disciplinary Board, 2025 Annual Report", url: REPORT },
      { label: "Active attorneys in Montgomery County", value: "5,203", source: "PA Disciplinary Board, 2025 Annual Report", url: REPORT },
      { label: "Active attorneys in Pennsylvania", value: "47,249", source: "PA Disciplinary Board, 2025 Annual Report", url: REPORT },
    ],
    outro: (
      <>
        Allegheny County ranks second among the counties the report lists. The Board&apos;s District IV Office of Disciplinary Counsel, which covers Western Pennsylvania, is at 437 Grant Street in Pittsburgh.
      </>
    ),
  },
  caseIntro: (
    <>
      These are the campaigns we build most for Pittsburgh firms, each with its own ads and screening. For the full system, see <Link href="/personal-injury-marketing" className={A}>personal injury marketing</Link>.
    </>
  ),
  caseTypes: [
    { title: "Car accident leads", text: "Highway, tunnel, bridge and city-street crashes, screened for fault and injury.", href: "/car-accident-leads" },
    { title: "Workers comp leads", text: "Workers hurt on the job, screened for reporting and claim status.", href: "/workers-comp-leads" },
    { title: "Slip and fall leads", text: "Premises injuries, including winter ice and snow falls, screened on where and when.", href: "/slip-and-fall-leads" },
    { title: "Truck accident leads", text: "Commercial vehicle crashes on I-76, I-79 and I-376.", href: "/truck-accident-leads" },
  ],
  proofIntro:
    "These published results are national, not from Pittsburgh: 530 leads in 7 days for a Texas personal injury firm, 76 MVA leads in 5 days and 203 MVA leads in 21 days. Past results do not guarantee future results.",
  approach: {
    title: "How we run campaigns for Pittsburgh firms",
    paras: [
      "Pennsylvania bars advertising for cases a firm plans to refer out, so we only build campaigns for case types that are a principal part of your practice. If you refer some matters to co-counsel, those stay out of the ads.",
      "We set campaign areas to Allegheny County and the counties your firm serves, such as Washington, Butler, Westmoreland and Beaver, and every ad includes the name and contact information of a responsible lawyer or firm.",
      <>Each inquiry is screened, gets an instant reply and is tracked to a signed case. See <Link href="/legal-intake" className={A}>legal intake</Link> or our <Link href="/law-firm-marketing/philadelphia-pa" className={A}>Philadelphia</Link> page.</>,
    ],
  },
  nearby: {
    title: "Areas we serve in Western Pennsylvania",
    intro: "Campaigns can cover Pittsburgh, Allegheny County or the Western Pennsylvania counties your firm serves, including:",
    places: ["Mt. Lebanon", "Bethel Park", "Monroeville", "McKeesport", "Penn Hills", "Ross Township", "Moon Township", "Cranberry Township", "Washington County", "Butler County", "Westmoreland County", "Beaver County"],
  },
  links: [
    { label: "Philadelphia law firm marketing", href: "/law-firm-marketing/philadelphia-pa" },
    { label: "Law firm marketing (national)", href: "/law-firm-marketing" },
    { label: "Workers comp leads", href: "/workers-comp-leads" },
    { label: "Pay per lead explained", href: "/pay-per-lead-for-attorneys" },
    { label: "Facebook ads for lawyers", href: "/facebook-ads-for-lawyers" },
    { label: "Personal injury marketing", href: "/personal-injury-marketing" },
  ],
  faqs: [
    { q: "How many lawyers practice in Allegheny County?", a: "The Disciplinary Board of the Supreme Court of Pennsylvania reports 8,688 active attorneys in Allegheny County in its 2025 Annual Report, second only to Philadelphia County with 13,617 among the counties it lists." },
    { q: "Can a Pittsburgh law firm pay for personal injury leads?", a: "Yes, within limits. The comments to Pennsylvania Rule 7.2 allow paying a lead generator only if it does not recommend the lawyer, does not suggest the referral is unpaid, and does not claim to have analyzed the person's legal problem." },
    { q: "Is a Facebook ad a solicitation under Pennsylvania rules?", a: "Generally no. The comments to Rule 7.3 say a communication directed to the general public, such as an Internet banner ad or a website, is not a solicitation. Text messages, however, count as live person-to-person contact." },
    { q: "Can a Pittsburgh firm advertise for cases it plans to refer out?", a: "No. Rule 7.2(j) bars advertising a practice limited to particular cases unless they are a principal part of the firm's practice, and bars advertising as a pretext to refer cases to other lawyers." },
    { q: "Do you cover law firms across Western Pennsylvania?", a: "Yes. Campaigns can cover Pittsburgh, Allegheny County or the Western Pennsylvania counties your firm serves, such as Washington, Butler, Westmoreland and Beaver counties, with each ad naming a responsible lawyer or firm." },
    { q: "Do you have results from Pittsburgh firms?", a: "Not yet published. Our published legal results are national campaigns, including 530 leads in 7 days for a Texas personal injury firm." },
  ],
};

export default function PittsburghLawFirmMarketingPage() {
  return <CityPage c={config} />;
}

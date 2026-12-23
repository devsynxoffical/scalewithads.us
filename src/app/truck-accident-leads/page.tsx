import type { Metadata } from "next";
import Link from "next/link";
import { Building2, ClipboardCheck, FileSearch, Megaphone, PhoneCall, ShieldCheck, Timer, Truck } from "lucide-react";
import { PillarPage, type PillarPageConfig } from "@/components/leads/PillarPage";
import { LEGAL_PRICING } from "@/components/leads/LegalBlocks";
import { pageMeta } from "@/lib/seo";

const PATH = "/truck-accident-leads";
const A = "font-bold text-purple-700 underline underline-offset-4";

export const metadata: Metadata = pageMeta({
  title: "Truck Accident Leads for Attorneys: 18-Wheeler Cases",
  description:
    "Exclusive truck accident leads for personal injury attorneys: 18-wheeler and commercial vehicle cases from your own Meta ads. How pricing and screening work.",
  path: PATH,
});

const config: PillarPageConfig = {
  path: PATH,
  updated: "2026-12-23",
  parent: ["Exclusive MVA Leads", "/exclusive-mva-leads"],
  crumb: "Truck Accident Leads",
  chip: "For personal injury attorneys",
  h1: ["Exclusive", "Truck Accident Leads", "for Personal Injury Attorneys"],
  intro: (
    <>
      Truck and 18-wheeler cases are harder to find than everyday car crashes, and more firms compete for each one. We run Facebook and Instagram campaigns in <strong className="text-stone-950">your own ad account</strong> that speak only to people hurt in a crash with a commercial vehicle, then screen every inquiry before your intake team calls.
    </>
  ),
  answerQuestion: "What are truck accident leads?",
  answer:
    "Truck accident leads are people injured in a crash with a commercial truck, such as an 18-wheeler, delivery truck or other company vehicle, who want to speak to a personal injury attorney. A qualified lead has a recent crash, an injury, medical treatment and no lawyer yet. The best ones are exclusive to one firm and called within minutes.",
  bullets: ["Never shared or resold", "Screened for a commercial vehicle", "Live in 14 to 21 days"],
  industry: "Personal injury (truck accidents)",
  formTitle: "Get truck accident leads",
  service: {
    name: "Truck accident leads for personal injury attorneys",
    serviceType: "Truck accident lead generation",
    description: "Exclusive truck and commercial vehicle accident case inquiries from Meta ads run in the law firm's own ad account, screened before intake.",
  },
  proofTitle: "Our published accident campaign results",
  proofIntro:
    "These results come from our motor vehicle accident and personal injury campaigns. We have not published a truck-only result yet. Click a result to see the Meta Ads dashboard it came from.",
  sections: [
    {
      id: "who",
      eyebrow: "Who it is for",
      title: ["Who truck accident leads", "are for"],
      paras: [
        "This service fits personal injury firms that already handle motor vehicle cases and want more commercial vehicle work. Truck cases usually ask more of a firm than a two-car collision, so it suits firms with an intake team that can call fast and attorneys ready to move quickly once a client signs.",
      ],
      list: [
        "Personal injury firms that take 18-wheeler and commercial truck cases",
        "Firms that want delivery truck and company vehicle cases",
        "MVA practices adding a separate truck campaign",
        "Firms with an intake team that can call within minutes",
      ],
    },
    {
      id: "how",
      eyebrow: "How it works",
      title: ["How truck accident lead", "generation works"],
      paras: [
        "A truck campaign is built separately from a car accident campaign. The ad, the landing page and the screening questions all refer to a commercial vehicle, so people from ordinary crashes do not fill your pipeline.",
      ],
      steps: [
        { title: "Case criteria", text: "We agree which truck cases you want, the states you take them in and what disqualifies a lead." },
        { title: "Truck-specific ads", text: "Video and image ads that describe a crash with a commercial truck, approved by your firm before launch." },
        { title: "Screening form", text: "Questions on the vehicle type, crash date, injuries, treatment and whether the person already has a lawyer." },
        { title: "Phone verification", text: "The number is verified, and an automatic text confirms the request within seconds." },
        { title: "Real-time delivery", text: "The lead reaches your intake team and CRM right away, tagged as a truck case." },
        { title: "Signed-case tracking", text: "Each lead is tracked to an outcome, and budget moves toward the ads that sign cases." },
      ],
    },
    {
      id: "different",
      eyebrow: "Truck vs car",
      title: ["How are truck accident leads different", "from car accident leads?"],
      paras: [
        <>A truck crash can involve more parties than a car crash, for example the driver and the company that operates the truck. That changes what your team needs to know on the first call, so the screening form asks whether a commercial vehicle was involved and what kind. For everyday collisions, see <Link href="/car-accident-leads" className={A}>car accident leads</Link>.</>,
      ],
      table: {
        caption: "Truck accident leads compared with car accident leads",
        head: ["", "Truck accident leads", "Car accident leads"],
        rows: [
          ["Vehicle involved", "A commercial truck or company vehicle", "Passenger cars"],
          ["How common", "Fewer cases, so fewer leads", "The most common accident case"],
          ["Screening", "Adds vehicle type and company questions", "Fault, injury, treatment, representation"],
          ["Campaign", "Its own ads, page and budget", "Its own ads, page and budget"],
        ],
      },
    },
    {
      id: "qualified",
      eyebrow: "Lead quality",
      title: ["What makes a truck accident lead", "qualified?"],
      paras: [
        <>Volume matters less than fit in truck work. Each lead answers the questions below before it reaches intake, and your firm sets the final list. The same approach runs across all our <Link href="/exclusive-mva-leads" className={A}>exclusive MVA leads</Link> campaigns.</>,
      ],
      cards: [
        { icon: Truck, title: "Commercial vehicle", text: "The crash involved a truck or company vehicle, not only passenger cars." },
        { icon: Timer, title: "Recent crash", text: "The date is recent and inside the filing deadline for your state." },
        { icon: ClipboardCheck, title: "Injury and treatment", text: "The person was hurt and has seen a doctor or received treatment." },
        { icon: ShieldCheck, title: "No lawyer yet", text: "They have not already signed with another firm." },
      ],
    },
    {
      id: "pricing",
      eyebrow: "Pricing",
      title: ["How pricing works for", "truck accident leads"],
      paras: [
        "There is no per-lead price. Your firm pays Meta directly for ad spend in its own ad account, plus our management fee, which is scoped on the strategy call based on your states, case types and budget. That means every truck lead is yours alone and you see exactly what each one cost.",
        "We have not published a truck-only campaign yet. Our published accident campaigns ran at $17.13, $18.69 and $26.93 per lead. A truck campaign reaches a smaller group of people than a car accident campaign and screens more tightly, so its cost per lead can be higher. What matters is the cost per signed truck case.",
      ],
      steps: [
        { title: "Set the budget", text: "You choose a monthly ad budget, paid straight to Meta from your firm's card." },
        { title: "Agree the fee", text: "Our management fee is fixed on the strategy call before anything launches." },
        { title: "Track every lead", text: "Each lead is tagged as a truck case and given an outcome by your intake team." },
        { title: "Report cost per signed case", text: "Ad spend divided by signed truck cases, so you can compare us with any vendor." },
      ],
    },
    {
      id: "qualification",
      eyebrow: "Qualification steps",
      title: ["From click to intake call:", "the qualification steps"],
      paras: [
        <>Every truck lead goes through the same steps before your intake team calls. Your firm can add or remove questions, and the same flow runs on our <Link href="/legal-intake" className={A}>legal intake</Link> setup.</>,
      ],
      steps: [
        { title: "1. Vehicle check", text: "Was a commercial truck, semi, 18-wheeler or company vehicle involved?" },
        { title: "2. Crash date and state", text: "When and where it happened, so the case fits your states and filing deadlines." },
        { title: "3. Injury and treatment", text: "Whether the person was hurt and has seen a doctor." },
        { title: "4. Representation", text: "Whether they already have a lawyer. If yes, the lead is filtered out." },
        { title: "5. Phone verification", text: "The number is confirmed, and an automatic text goes out within seconds." },
        { title: "6. Intake call", text: "The lead reaches your intake team in real time, tagged as a truck case, ready for a call in minutes." },
      ],
    },
    {
      id: "alternative",
      eyebrow: "Buy or build",
      title: ["Should you buy truck accident leads", "or generate your own?"],
      paras: [
        "Lead vendors sell truck accident leads per lead, and some sell the same lead to several firms. That is fast, but you race other firms to the phone and own nothing when you stop paying.",
        <>Generating your own means the ads run in your firm&apos;s account, every lead is yours alone and the data stays with you. It takes 14 to 21 days to launch. Compare the models in <Link href="/pay-per-lead-for-attorneys" className={A}>pay per lead for attorneys</Link>, and work out your numbers with the <Link href="/cost-per-signed-case-calculator" className={A}>cost per signed case calculator</Link>.</>,
      ],
      cards: [
        { icon: Building2, title: "Your account", text: "Ads run in your Meta ad account, so the audience data and history are yours." },
        { icon: Megaphone, title: "Your message", text: "You approve every ad and landing page before it runs." },
        { icon: PhoneCall, title: "Your leads", text: "Each inquiry goes to your intake team only, in real time." },
        { icon: FileSearch, title: "Your numbers", text: "You see cost per lead and cost per signed case by campaign." },
      ],
    },
  ],
  pricing: LEGAL_PRICING,
  faqs: [
    { q: "What are truck accident leads?", a: "Truck accident leads are inquiries from people injured in a crash with a commercial truck, such as an 18-wheeler, delivery truck or other company vehicle, who want to speak to a personal injury attorney. Firms either buy them from lead vendors or generate them with their own advertising, which keeps every lead exclusive." },
    { q: "Are your truck accident leads exclusive?", a: "Yes. The campaigns run in your law firm's own Meta ad account, and every inquiry is sent straight to your intake team. No lead is shared with or resold to another firm, and the ads, landing pages and lead data stay with your firm if we stop working together." },
    { q: "How much do truck accident leads cost?", a: "It depends on your state, competition and how tightly you screen. We have not published a truck-only campaign. Our published accident campaigns ran at $17.13 to $26.93 per lead, and a truck campaign reaches a smaller group of people, so its cost per lead can differ. Compare sources on cost per signed case, not price per lead." },
    { q: "Can I buy 18-wheeler accident leads?", a: "Lead vendors sell 18-wheeler and semi truck leads per lead, and some sell the same lead to more than one firm. We do not sell leads. We run truck campaigns in your firm's own Meta ad account, so every 18-wheeler lead is exclusive to your firm and the data stays with you." },
    { q: "How does pricing work for truck accident leads?", a: "There is no per-lead price. Your firm pays Meta directly for ad spend in its own ad account, plus a management fee scoped on the strategy call. We report cost per lead and cost per signed truck case, so you can compare the campaign with any other source." },
    { q: "How do you screen truck accident leads?", a: "Every lead answers questions about the type of vehicle involved, the crash date, injuries, medical treatment, fault and whether they already have a lawyer. Phone numbers can be verified with a one-time code. Your firm sets the final questions, so only the cases you want reach your intake team." },
    { q: "Can truck accidents run as a separate campaign?", a: "Yes, and they should. A truck campaign has its own ads, landing page, screening form, budget and reporting. That keeps car accident inquiries out of the truck pipeline and lets you see exactly what a truck lead and a signed truck case cost your firm." },
    { q: "How fast can a truck accident campaign start?", a: "Campaigns typically go live 14 to 21 days after the kickoff call. That time covers case criteria, audience research, ad and landing page creation, your firm's approval of every asset, and the follow-up and tracking setup. Leads start once the ads are approved and running." },
  ],
  faqTitle: "truck accident leads.",
  finalTitle: "Get truck accident leads no other firm is calling",
  finalBullets: ["A campaign plan for your states and truck case types", "The screening questions we would use for your firm", "No obligation, no long-term lock-in"],
  related: [
    { kind: "Service", title: "Exclusive MVA leads", text: "All motor vehicle accident cases, each as its own campaign.", href: "/exclusive-mva-leads" },
    { kind: "Service", title: "Motorcycle accident leads", text: "Rider injury cases screened before intake.", href: "/motorcycle-accident-leads" },
    { kind: "Service", title: "Personal injury lead generation", text: "The full done-for-you lead system for PI firms.", href: "/personal-injury-lead-generation" },
  ],
};

export default function TruckAccidentLeadsPage() {
  return <PillarPage c={config} />;
}

import type { Metadata } from "next";
import Link from "next/link";
import { BadgeCheck, Building2, Crosshair, HardHat, HeartPulse, Megaphone, MessageSquare, Package, Repeat, Truck, BarChart3 } from "lucide-react";
import { LegalLeadPage, type LegalLeadPageConfig } from "@/components/leads/LegalLeadPage";
import { pageMeta } from "@/lib/seo";
import { LEGAL_PRICING, SHARED_FACTS } from "@/components/leads/LegalBlocks";

const PATH = "/workers-comp-leads";

export const metadata: Metadata = pageMeta({
  title: "Workers Comp Leads for Attorneys: Exclusive and Screened",
  description:
    "Exclusive workers' compensation leads for attorneys from Meta ads in your own account, screened for work injury, reporting and representation.",
  path: PATH,
});

const config: LegalLeadPageConfig = {
  path: PATH,
  crumb: "Workers Comp Leads",
  chip: "For workers' compensation attorneys",
  h1: ["Exclusive", "Workers Comp Leads", "for Attorneys"],
  intro: (
    <>
      Injured workers who need a workers&apos; compensation lawyer, reached with Facebook and Instagram ads in <strong className="text-stone-950">your own ad account</strong> and screened before they reach intake. It&apos;s the same lead system behind our{" "}
      <Link href="/exclusive-mva-leads" className="font-bold text-purple-700 underline underline-offset-4">MVA campaigns</Link>, built around work injuries.
    </>
  ),
  bullets: ["Exclusive to your firm", "Screened for work injury", "Live in 14 to 21 days"],
  industry: "Workers' compensation",
  formTitle: "Get workers comp leads",
  formSubmit: "Get my lead plan",
  service: {
    name: "Workers' compensation leads for attorneys",
    serviceType: "Workers' compensation lead generation",
    description: "Exclusive workers' compensation case inquiries from Meta Ads run in the law firm's own ad account, qualified before intake.",
    audience: "Workers' compensation law firms",
  },
  showProof: false,
  cardsEyebrow: "Who the ads reach",
  cardsTitle: ["Campaigns for the", "industries injuries happen in"],
  cardsIntro: "Workers in different jobs get hurt in different ways and respond to different messages. Each group gets its own ads and landing page.",
  cards: [
    { icon: HardHat, title: "Construction workers", text: "Falls, equipment and site injuries, in English and Spanish where needed." },
    { icon: Package, title: "Warehouse & logistics", text: "Lifting, forklift and repetitive injuries in warehouses and distribution centers." },
    { icon: Truck, title: "Drivers & delivery", text: "Truck drivers, couriers and delivery workers hurt on the job." },
    { icon: HeartPulse, title: "Healthcare workers", text: "Nurses, aides and caregivers with lifting and patient-handling injuries." },
    { icon: Repeat, title: "Repetitive strain", text: "Carpal tunnel, back and shoulder injuries that develop over time." },
    { icon: Building2, title: "Denied or delayed claims", text: "Workers whose claim was denied, delayed or cut off by the employer's insurer." },
  ],
  qualifyTitle: ["Screen every claim", "before intake"],
  qualifyIntro: (
    <>
      Every lead is screened before intake: a short form confirms the injury happened at work, that it was reported and whether the worker already has a lawyer. Your intake team only speaks to people you can help. For the full process, read{" "}
      <Link href="/blog/how-to-get-workers-comp-leads" className="font-bold text-purple-700 underline underline-offset-4">how to get workers&apos; comp leads</Link>.
    </>
  ),
  questions: [
    "Were you injured while working?",
    "Have you reported the injury to your employer?",
    "Has your claim been denied, delayed or reduced?",
    "Are you receiving medical treatment?",
    "Do you already have a lawyer?",
  ],
  showCalculator: true,
  answerQuestion: "What are workers comp leads?",
  answer:
    "Workers comp leads are people injured on the job who want help with a workers' compensation claim, often after a claim was denied, delayed or reduced. Good leads are screened for a work injury, reporting, claim status and representation before intake calls. We have not published workers comp results yet.",
  pricing: LEGAL_PRICING,
  keyFacts: [
    ["Who it is for", "Workers' compensation attorneys and personal injury firms adding a workers comp practice."],
    ["Published result", "None yet. Our published legal results come from MVA and personal injury campaigns."],
    ...SHARED_FACTS,
  ],
  guide: {
    eyebrow: "Finding leads",
    title: ["How to find", "workers comp leads"],
    paras: [
      "Workers compensation leads come from four places: referrals, search, social ads and lead vendors. Referrals are the strongest but hard to scale. Search catches people who already have a problem with a claim. Lead vendors are quick, but leads are often shared between firms.",
      "Social ads work differently. Instead of waiting for an injured worker to search, they reach people by job and industry, such as construction, warehousing, delivery and healthcare, in the states where you practice. The ad speaks to a specific situation, like a denied or delayed claim, and a short form screens the worker before your intake team calls.",
      "Workers compensation is state law, so the rules, deadlines and benefits differ in every state. That is why every campaign is built for the states you practice in, with qualifying questions your firm sets, rather than one national form.",
      <>For a step-by-step version, read <Link href="/blog/how-to-get-workers-comp-leads" className="font-bold text-purple-700 underline underline-offset-4">how to get workers&apos; comp leads</Link>. If your firm also takes accident cases, see <Link href="/personal-injury-lead-generation" className="font-bold text-purple-700 underline underline-offset-4">personal injury lead generation</Link>.</>,
    ],
    list: [
      "Target by job, industry and state",
      "Speak to one situation per ad, such as a denied claim",
      "Screen for work injury, reporting, claim status and representation",
      "Reply in seconds and call within minutes",
    ],
  },
  guide2: {
    eyebrow: "Buying leads",
    title: ["Exclusive vs shared", "workers comp leads"],
    paras: [
      "Workers comp leads are sold in two ways. Shared leads go to several firms at once, so the firm that calls first usually wins the case. Exclusive leads go to one firm only. They cost more per lead, but nobody else is calling the same injured worker.",
      "With our model you do not buy leads at all. The ads run in your firm's own Meta ad account, so every workers comp lead is exclusive, the data stays with your firm and you can see what each lead and each signed case cost.",
      "Before you buy workers compensation leads from anyone, ask these questions:",
    ],
    list: [
      "Is each lead sent to my firm only?",
      "Does the form confirm a work injury, a reported claim and no current lawyer?",
      "Are leads from the states I am licensed in?",
      "How fast is each lead delivered, and is the phone number verified?",
      "Who owns the ads and the lead data if we stop?",
    ],
  },
  steps: [
    { icon: Crosshair, title: "Audience research", text: "Industries, job types and areas mapped for the states you practice in." },
    { icon: Megaphone, title: "Ads & landing pages", text: "Work-injury ads and pages, approved by your firm before launch." },
    { icon: BadgeCheck, title: "Qualification", text: "Work-injury, reporting, claim-status and representation questions." },
    { icon: MessageSquare, title: "Instant follow-up", text: "An SMS and email in seconds, and the lead lands in your CRM." },
    { icon: BarChart3, title: "Optimize on signed cases", text: "Budget moves toward the audiences and ads that produce signed cases." },
  ],
  compliance: "Your firm reviews and approves every ad and landing page before launch, so they can be checked against your state bar's attorney advertising rules. We have not yet published workers' comp case studies; our published legal results come from MVA and personal injury campaigns.",
  faqs: [
    { q: "What are workers comp leads?", a: "Workers' comp leads are inquiries from people injured at work who want help with a workers' compensation claim, often after a claim was denied, delayed or reduced." },
    { q: "How do lawyers find workers comp leads?", a: "Most firms rely on referrals, search ads, lead vendors or social media ads. Facebook and Instagram ads in the firm's own ad account reach injured workers directly, and every lead is screened for a work injury, a reported claim and existing representation before it reaches intake." },
    { q: "Can I buy workers comp leads?", a: "Yes. Lead vendors sell workers comp leads per lead, and some share each lead with several firms. We do not sell leads. We run workers comp campaigns in your firm's own Meta ad account, so every lead is exclusive to your firm." },
    { q: "Are workers comp leads different from personal injury leads?", a: "Yes. A workers comp lead was hurt on the job and usually claims benefits from the employer's insurer, while a personal injury lead usually claims against someone at fault, such as another driver. The screening questions and the ads are different for each." },
    { q: "Are these workers' comp leads exclusive?", a: "Yes. The ads run in your firm's own ad account and every inquiry goes only to your intake team." },
    { q: "How are leads qualified?", a: "Every form asks whether the injury happened at work, whether it was reported, the status of the claim, treatment and whether the person already has a lawyer. Your firm sets the final questions." },
    { q: "How much do workers' comp leads cost?", a: "It depends on your state, audience and offer. You pay Meta directly for ad spend plus our fee, and you can estimate your cost per signed case with the calculator on this page." },
    { q: "Do you have workers' comp results?", a: "Our published legal results are from MVA and personal injury campaigns, which use the same system. We will publish workers' comp results once a campaign has enough data to share." },
  ],
  faqTitle: "workers comp leads.",
  finalTitle: "Get workers' comp leads only your firm receives",
  finalBullets: ["A campaign plan for your state and industries", "Qualifying questions built with your intake team", "No obligation, no long-term lock-in"],
  related: [
    { kind: "Service", title: "Facebook ads for lawyers", text: "Meta Ads for personal injury, workers' comp and mass tort practices.", href: "/facebook-ads-for-lawyers" },
    { kind: "Service", title: "Exclusive MVA leads", text: "See the published MVA results behind this system.", href: "/exclusive-mva-leads" },
    { kind: "Service", title: "Mass tort leads", text: "Criteria-based campaigns for mass tort dockets.", href: "/mass-tort-leads" },
  ],
};

export default function WorkersCompLeadsPage() {
  return <LegalLeadPage c={config} />;
}

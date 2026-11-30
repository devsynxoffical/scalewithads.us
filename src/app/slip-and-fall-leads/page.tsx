import type { Metadata } from "next";
import Link from "next/link";
import { Camera, ClipboardCheck, FileText, MapPin, ShieldCheck, Stethoscope, Store, Timer } from "lucide-react";
import { PillarPage, type PillarPageConfig } from "@/components/leads/PillarPage";
import { LEGAL_PRICING } from "@/components/leads/LegalBlocks";
import { pageMeta } from "@/lib/seo";

const PATH = "/slip-and-fall-leads";
const A = "font-bold text-purple-700 underline underline-offset-4";

export const metadata: Metadata = pageMeta({
  title: "Slip and Fall Leads for Personal Injury Law Firms",
  description:
    "Slip and fall leads for personal injury law firms: exclusive premises injury inquiries from your own Meta ads, screened for location, injury and treatment.",
  path: PATH,
});

const config: PillarPageConfig = {
  path: PATH,
  updated: "2026-11-30",
  parent: ["Personal Injury Lead Generation", "/personal-injury-lead-generation"],
  crumb: "Slip and Fall Leads",
  chip: "For personal injury law firms",
  h1: ["Exclusive", "Slip and Fall Leads", "for Personal Injury Law Firms"],
  intro: (
    <>
      Slip and fall cases depend on details: where the person fell, what caused it and whether anyone knew about the hazard. A lead without those details wastes intake time. We run Facebook and Instagram campaigns in <strong className="text-stone-950">your own ad account</strong> and collect the facts your team needs before the first call.
    </>
  ),
  answerQuestion: "What are slip and fall leads?",
  answer:
    "Slip and fall leads are people who were injured in a fall on someone else's property, such as a store, parking lot or apartment building, and want to speak to a personal injury lawyer. A useful lead includes where and when the fall happened, what caused it, the injury and any treatment, and whether the person already has a lawyer.",
  bullets: ["Never shared or resold", "Screened for location and cause", "Live in 14 to 21 days"],
  industry: "Personal injury (slip and fall)",
  formTitle: "Get slip and fall leads",
  service: {
    name: "Slip and fall leads for personal injury law firms",
    serviceType: "Premises liability lead generation",
    description: "Exclusive slip and fall and premises injury inquiries from Meta ads run in the law firm's own ad account, screened for location, cause, injury and treatment.",
  },
  proofTitle: "Our published legal campaign results",
  proofIntro:
    "The results below are from our personal injury and motor vehicle accident campaigns. We have no published slip and fall result yet, and we will only add one with a real dashboard.",
  sections: [
    {
      id: "who",
      eyebrow: "Who it is for",
      title: ["Who slip and fall leads", "are for"],
      paras: [
        "This service is for personal injury firms that take premises cases and want a steady flow of them, alongside or apart from accident work. These cases are screened more heavily than car crashes, so it suits firms that are selective about what they sign.",
      ],
      list: [
        "Personal injury firms that take premises liability cases",
        "Firms that want to add a case type beyond car accidents",
        "Firms with clear rules on which falls they accept",
        "Firms whose intake team asks detailed questions",
      ],
    },
    {
      id: "how",
      eyebrow: "How it works",
      title: ["How slip and fall lead", "generation works"],
      paras: [
        "The campaign is built around the questions your attorneys ask before taking a premises case. The form does that first pass, so intake starts the call with the basics already known.",
      ],
      steps: [
        { title: "Acceptance rules", text: "Your firm defines which falls it takes: property types, injuries and time limits." },
        { title: "Ads for one situation", text: "Creative about a fall on someone else's property, approved by your firm before launch." },
        { title: "Detailed screening", text: "Where it happened, what caused the fall, the injury, treatment and whether it was reported." },
        { title: "Instant follow-up", text: "A text and email within seconds, so the person hears from your firm first." },
        { title: "Delivery to intake", text: "The lead arrives in your CRM with every answer attached, tagged as a premises case." },
        { title: "Weekly review", text: "We compare accepted and declined leads with you and tighten the questions." },
      ],
    },
    {
      id: "screening",
      eyebrow: "Screening",
      title: ["What should a slip and fall", "intake form ask?"],
      paras: [
        "Premises cases turn on facts that an accident form does not cover. These are the questions we start from. Your attorneys decide the final list and what counts as a qualified lead under your state's law.",
      ],
      cards: [
        { icon: MapPin, title: "Where did you fall?", text: "The kind of property: a store, restaurant, parking lot, workplace or rental home." },
        { icon: Store, title: "What caused it?", text: "A wet floor, ice, a broken step, poor lighting or something else." },
        { icon: Timer, title: "When did it happen?", text: "A recent date that your team can check against the filing deadline." },
        { icon: Stethoscope, title: "Were you treated?", text: "Whether the person saw a doctor or went to the hospital." },
        { icon: FileText, title: "Was it reported?", text: "Whether the owner, manager or staff were told, and if a report exists." },
        { icon: Camera, title: "Any photos or witnesses?", text: "Evidence the person already has, which helps intake judge the case." },
      ],
    },
    {
      id: "different",
      eyebrow: "Compared",
      title: ["How are slip and fall leads different", "from car accident leads?"],
      paras: [
        <>Both are personal injury cases, but the first conversation is different. A car accident lead is mostly about fault, injury and insurance. A premises lead is about the property, the hazard and whether it was known. See <Link href="/car-accident-leads" className={A}>car accident leads</Link> for the accident side.</>,
      ],
      table: {
        caption: "Slip and fall leads compared with car accident leads",
        head: ["", "Slip and fall leads", "Car accident leads"],
        rows: [
          ["Where it happens", "On someone else's property", "On the road"],
          ["Key screening facts", "Location, cause, report, evidence", "Fault, injury, treatment"],
          ["Screening depth", "More questions before intake", "Fewer questions before intake"],
          ["Campaign setup", "Its own ads, form and reporting", "Its own ads, form and reporting"],
        ],
      },
    },
    {
      id: "alternative",
      eyebrow: "Buy or build",
      title: ["Buying slip and fall leads vs", "running your own campaign"],
      paras: [
        "A vendor will sell slip and fall leads per lead, often with only a name, a phone number and a one-line description. Your intake team then does all the screening, and the same lead may reach other firms.",
        <>With your own campaign, the form asks your questions, every lead goes only to your firm and you keep the ad account and data. Read <Link href="/pay-per-lead-for-attorneys" className={A}>pay per lead for attorneys</Link> for the full comparison, and see the wider system in <Link href="/personal-injury-lead-generation" className={A}>personal injury lead generation</Link>.</>,
      ],
      cards: [
        { icon: ClipboardCheck, title: "Your questions", text: "The form screens the way your attorneys would." },
        { icon: ShieldCheck, title: "Your leads only", text: "No inquiry is shared with or resold to another firm." },
        { icon: FileText, title: "Your data", text: "The ad account, forms and lead history stay with your firm." },
      ],
    },
  ],
  pricing: LEGAL_PRICING,
  faqs: [
    { q: "What are slip and fall leads?", a: "Slip and fall leads are inquiries from people who were hurt in a fall on someone else's property and want to speak to a personal injury lawyer. Good leads include where and when the fall happened, what caused it, the injury, any medical treatment and whether the person already has a lawyer." },
    { q: "Are slip and fall leads exclusive to my firm?", a: "Yes. The ads run in your law firm's own Meta ad account, and each inquiry is delivered only to your intake team. We do not share or resell leads. If we stop working together, the ad account, the forms and the lead data all stay with your firm." },
    { q: "How much do slip and fall leads cost?", a: "We have not published a slip and fall campaign, so we do not quote a figure for this case type. Our published personal injury and accident campaigns ran at $17.13 to $26.93 per lead. Premises leads are screened more heavily, so compare any source on cost per signed case." },
    { q: "Do you have slip and fall results?", a: "Not yet. Our published legal results come from personal injury and motor vehicle accident campaigns, each shown with a dated dashboard on our results page. We will add a slip and fall result only when a campaign has enough data and we can show the dashboard behind it." },
    { q: "Why are slip and fall leads harder to qualify?", a: "A premises case depends on details such as the type of property, what caused the fall, whether it was reported and what evidence exists. Many falls do not meet a firm's acceptance rules. A detailed screening form filters those out before your intake team spends time on a call." },
    { q: "Can slip and fall run with our accident campaigns?", a: "Yes. Slip and fall runs as its own campaign, with a separate budget, ads, landing page and screening form. Accident campaigns keep running beside it, and you see lead cost and signed-case cost for each case type separately, so you can decide where to put more budget." },
  ],
  faqTitle: "slip and fall leads.",
  finalTitle: "Get premises cases screened before intake",
  finalBullets: ["A campaign plan built on your acceptance rules", "The screening form we would use for your firm", "No obligation, no long-term lock-in"],
  related: [
    { kind: "Service", title: "Personal injury lead generation", text: "The full done-for-you lead system for PI firms.", href: "/personal-injury-lead-generation" },
    { kind: "Service", title: "Workers comp leads", text: "Injured workers screened for reporting and claim status.", href: "/workers-comp-leads" },
    { kind: "Service", title: "Legal intake", text: "Fast follow-up and screening behind every campaign.", href: "/legal-intake" },
  ],
};

export default function SlipAndFallLeadsPage() {
  return <PillarPage c={config} />;
}

import type { Metadata } from "next";
import Link from "next/link";
import { Bike, ClipboardCheck, HeartPulse, MapPin, MessageSquare, ShieldCheck, Timer, Users } from "lucide-react";
import { PillarPage, type PillarPageConfig } from "@/components/leads/PillarPage";
import { LEGAL_PRICING } from "@/components/leads/LegalBlocks";
import { pageMeta } from "@/lib/seo";

const PATH = "/motorcycle-accident-leads";
const A = "font-bold text-purple-700 underline underline-offset-4";

export const metadata: Metadata = pageMeta({
  title: "Motorcycle Accident Leads for Injury Attorneys",
  description:
    "Motorcycle accident leads for injury attorneys: exclusive rider case inquiries from Meta ads in your own account, screened for injury, treatment and fault.",
  path: PATH,
});

const config: PillarPageConfig = {
  path: PATH,
  updated: "2026-11-30",
  parent: ["Exclusive MVA Leads", "/exclusive-mva-leads"],
  crumb: "Motorcycle Accident Leads",
  chip: "For personal injury attorneys",
  h1: ["Exclusive", "Motorcycle Accident Leads", "for Injury Attorneys"],
  intro: (
    <>
      Riders are a distinct audience. They follow different pages, read different publications and respond to different messages than drivers. We build Facebook and Instagram campaigns in <strong className="text-stone-950">your own ad account</strong> around riding interests in the areas you serve, and screen every inquiry before intake.
    </>
  ),
  answerQuestion: "What are motorcycle accident leads?",
  answer:
    "Motorcycle accident leads are riders or passengers injured in a motorcycle crash who want to speak to a personal injury attorney. A qualified lead has a recent crash, an injury, medical treatment and no lawyer yet. Because riders share clear interests, they can be reached with ads written for them, not with a general accident ad.",
  bullets: ["Never shared or resold", "Built around riding interests", "Live in 14 to 21 days"],
  industry: "Personal injury (motorcycle accidents)",
  formTitle: "Get motorcycle accident leads",
  service: {
    name: "Motorcycle accident leads for injury attorneys",
    serviceType: "Motorcycle accident lead generation",
    description: "Exclusive motorcycle accident case inquiries from Meta ads run in the law firm's own ad account, built around riding audiences and screened before intake.",
  },
  proofTitle: "Our published accident campaign results",
  proofIntro:
    "These dashboards are from our motor vehicle accident and personal injury campaigns. A motorcycle-only result has not been published yet. Click a result to open its Meta Ads dashboard.",
  sections: [
    {
      id: "who",
      eyebrow: "Who it is for",
      title: ["Who motorcycle accident leads", "are for"],
      paras: [
        "This is for personal injury firms that want rider cases as a focused part of their practice, not as an occasional by-product of a general accident campaign. It works best in areas with an active riding community and for firms that can respond fast.",
      ],
      list: [
        "Injury firms that want motorcycle cases as a practice focus",
        "Firms in areas with an active riding community",
        "MVA practices splitting motorcycle from car campaigns",
        "Firms with attorneys who ride or know the community",
      ],
    },
    {
      id: "how",
      eyebrow: "How it works",
      title: ["How motorcycle accident lead", "generation works"],
      paras: [
        "The campaign starts with the audience. Instead of bidding on broad legal interests, we map the interests riders actually have, then write ads that sound like they were made for riders.",
      ],
      steps: [
        { title: "Rider audience research", text: "We map riding interests, brands, events and communities in the areas your firm serves." },
        { title: "Ads written for riders", text: "Creative that speaks to a motorcycle crash specifically, approved by your firm before launch." },
        { title: "Screening form", text: "Questions on the crash date, injuries, treatment, who was at fault and existing representation." },
        { title: "Instant reply", text: "A text and email go out within seconds, so the rider knows your firm received the request." },
        { title: "Delivery to intake", text: "The lead lands in your CRM tagged as a motorcycle case, with the answers attached." },
        { title: "Optimization", text: "Budget moves toward the audiences and ads that produce signed rider cases." },
      ],
    },
    {
      id: "audience",
      eyebrow: "Audience",
      title: ["How do you reach injured riders", "on Facebook?"],
      paras: [
        "You do not target injured people. You reach riders in your area, and the ad lets the ones who were recently in a crash raise their hand. A rider who was hurt recognizes an ad written for riders and ignores a generic accident ad.",
        <>This is the same audience research method we teach in the <Link href="/private-mastermind/personal-injury-facebook-ads" className={A}>personal injury Facebook ads mastermind</Link>, where motorcycle accidents are one of the four case types covered.</>,
      ],
      cards: [
        { icon: Bike, title: "Riding interests", text: "Audiences built from what riders follow, not from legal keywords." },
        { icon: MapPin, title: "Your service area", text: "Ads shown only in the cities and counties you take cases from." },
        { icon: Users, title: "Riders and passengers", text: "Messaging covers the person riding and anyone riding with them." },
        { icon: MessageSquare, title: "One clear next step", text: "A short form, then a fast reply from your firm." },
      ],
    },
    {
      id: "qualified",
      eyebrow: "Lead quality",
      title: ["What makes a motorcycle accident lead", "qualified?"],
      paras: [
        "A form fill is only useful if your firm can take the case. Every motorcycle lead answers these points first, and your firm can add its own questions. Rules that affect rider cases differ by state, so your attorneys decide what qualifies.",
      ],
      table: {
        caption: "Motorcycle accident lead qualification questions",
        head: ["Question", "Why your intake team needs it"],
        rows: [
          ["When did the crash happen?", "Confirms the case is recent and inside the filing deadline"],
          ["Were you injured?", "Separates injury cases from property damage only"],
          ["Have you had medical treatment?", "Shows the injury has been documented"],
          ["Who was at fault?", "Gives intake the rider's view before the first call"],
          ["Do you already have a lawyer?", "Avoids calling people who are represented"],
        ],
      },
    },
    {
      id: "alternative",
      eyebrow: "Compared",
      title: ["A motorcycle campaign vs a general", "MVA campaign"],
      paras: [
        <>A general accident campaign will bring a few motorcycle cases, mixed in with car crashes. A dedicated motorcycle campaign needs its own budget but lets you speak to riders directly and measure rider cases on their own. Most firms start with <Link href="/exclusive-mva-leads" className={A}>exclusive MVA leads</Link> and add motorcycle once intake can handle the volume. For commercial vehicle cases, see <Link href="/truck-accident-leads" className={A}>truck accident leads</Link>.</>,
      ],
      cards: [
        { icon: ClipboardCheck, title: "Separate reporting", text: "See what a rider lead and a signed rider case cost on their own." },
        { icon: HeartPulse, title: "Injury-first screening", text: "Leads without an injury are filtered before intake." },
        { icon: Timer, title: "Fast follow-up", text: "An instant reply and a call within minutes." },
        { icon: ShieldCheck, title: "Your approval", text: "Your firm signs off on every ad and page." },
      ],
    },
  ],
  pricing: LEGAL_PRICING,
  faqs: [
    { q: "What are motorcycle accident leads?", a: "Motorcycle accident leads are inquiries from riders or passengers who were injured in a motorcycle crash and want to speak to a personal injury attorney. A firm can buy them from a lead vendor, where they may be shared, or generate them with its own advertising so every lead is exclusive." },
    { q: "Are the motorcycle accident leads exclusive?", a: "Yes. We run the ads in your law firm's own Meta ad account and send each inquiry directly to your intake team. Nothing is shared with or resold to another firm. Your firm also keeps the ads, the landing pages and the lead data if the engagement ends." },
    { q: "How much do motorcycle accident leads cost?", a: "The cost depends on your state, the size of the riding community in your area and how strictly you screen. We have not published a motorcycle-only campaign yet. Our published accident campaigns ran at $17.13 to $26.93 per lead. Judge any source on cost per signed case." },
    { q: "How do you target motorcycle riders with ads?", a: "We build audiences from riding interests in the areas your firm serves, then write ads that speak to a motorcycle crash. People who were recently hurt respond by filling in a short form. We do not target people based on injuries or health, only on interests and location." },
    { q: "Can motorcycle leads run alongside car accident leads?", a: "Yes. Each case type runs as its own campaign with a separate budget, ad set, landing page and screening form. That way your intake team knows what kind of case is coming in, and you can compare the cost of a signed motorcycle case with a signed car accident case." },
    { q: "How soon can we get motorcycle accident leads?", a: "A campaign typically goes live 14 to 21 days after the kickoff call. During that time we research the audience, write the ads and landing page, set up screening and follow-up, and wait for your firm to approve every asset. Leads begin once the ads are running." },
  ],
  faqTitle: "motorcycle accident leads.",
  finalTitle: "Get rider cases only your firm is calling",
  finalBullets: ["A rider audience plan for your service area", "The screening questions we would use for your firm", "No obligation, no long-term lock-in"],
  related: [
    { kind: "Service", title: "Exclusive MVA leads", text: "All motor vehicle accident cases, each as its own campaign.", href: "/exclusive-mva-leads" },
    { kind: "Service", title: "Truck accident leads", text: "18-wheeler and commercial vehicle cases.", href: "/truck-accident-leads" },
    { kind: "Service", title: "Car accident leads", text: "Auto accident inquiries screened for fault and injury.", href: "/car-accident-leads" },
  ],
};

export default function MotorcycleAccidentLeadsPage() {
  return <PillarPage c={config} />;
}

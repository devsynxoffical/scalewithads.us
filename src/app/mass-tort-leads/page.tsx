import type { Metadata } from "next";
import Link from "next/link";
import { BadgeCheck, BarChart3, ClipboardList, Crosshair, FileSearch, Layers, Megaphone, MessageSquare, Pill, ShieldCheck } from "lucide-react";
import { LegalLeadPage, type LegalLeadPageConfig } from "@/components/leads/LegalLeadPage";
import { pageMeta } from "@/lib/seo";
import { LEGAL_PRICING, SHARED_FACTS } from "@/components/leads/LegalBlocks";

const PATH = "/mass-tort-leads";

export const metadata: Metadata = pageMeta({
  title: "Mass Tort Leads and Facebook Advertising for Law Firms",
  description:
    "Qualified mass tort leads built around your criteria: product or exposure, dates and diagnosis screened before intake, from ads in your own account.",
  path: PATH,
});

const config: LegalLeadPageConfig = {
  path: PATH,
  crumb: "Mass Tort Leads",
  chip: "For mass tort law firms",
  h1: ["Exclusive", "Mass Tort Leads", "Screened to Your Criteria"],
  intro: (
    <>
      Mass tort campaigns live or die on criteria. We run Facebook and Instagram ads in <strong className="text-stone-950">your own ad account</strong> and screen every claimant against your tort&apos;s requirements before they reach intake, using the same system behind our{" "}
      <Link href="/exclusive-mva-leads" className="font-bold text-purple-700 underline underline-offset-4">MVA campaigns</Link>.
    </>
  ),
  bullets: ["Exclusive to your firm", "Criteria-based screening", "You own the data"],
  industry: "Mass tort",
  formTitle: "Get mass tort leads",
  formSubmit: "Get my campaign plan",
  service: {
    name: "Mass tort leads for law firms",
    serviceType: "Mass tort lead generation",
    description: "Exclusive mass tort claimant inquiries from Meta Ads run in the law firm's own ad account, screened against case criteria.",
    audience: "Mass tort law firms",
  },
  showProof: false,
  cardsEyebrow: "How campaigns are built",
  cardsTitle: ["Built around", "your case criteria"],
  cardsLead: (
    <>
      <strong className="text-stone-950">What is a mass tort?</strong> A mass tort is a civil case where many people are harmed by the same product, drug or action, such as a defective medical device or a harmful chemical. Unlike a class action, each claimant keeps an individual case, so firms need to sign and manage many individual clients.
    </>
  ),
  cardsIntro: "Every mass tort has strict criteria: product, exposure dates, diagnosis and timing. We build the ad and the screening form around your exact criteria, so claimants who do not qualify are filtered out before they reach your intake team.",
  cards: [
    { icon: FileSearch, title: "Criteria first", text: "Product or exposure, dates, qualifying diagnoses and states, defined with your team before launch." },
    { icon: Pill, title: "Product & pharmaceutical torts", text: "Campaigns for product liability and drug cases, with messaging your firm approves." },
    { icon: Layers, title: "One campaign per tort", text: "Each tort runs separately, with its own budget, ads, page and reporting." },
    { icon: ClipboardList, title: "Intake-ready questionnaires", text: "Answers collected up front, so intake can move straight to documents." },
    { icon: ShieldCheck, title: "Your accounts, your data", text: "Ads, pages and claimant data stay in your firm's accounts." },
    { icon: BarChart3, title: "Signed-case reporting", text: "Track spend from ad click to signed retainer, by tort and by ad." },
  ],
  qualifyTitle: ["Claimants checked against", "your criteria"],
  qualifyIntro: (
    <>
      Each claimant answers questions about product use, dates, diagnosis and existing representation. Phone numbers are verified, and qualified claimants are sent to <Link href="/legal-intake" className="font-bold text-purple-700 underline underline-offset-4">intake</Link> in real time. It is the same screening approach we use for <Link href="/personal-injury-lead-generation" className="font-bold text-purple-700 underline underline-offset-4">personal injury lead generation</Link> and <Link href="/workers-comp-leads" className="font-bold text-purple-700 underline underline-offset-4">workers comp leads</Link>.
    </>
  ),
  questions: [
    "Did you use or were you exposed to the product, and when?",
    "Were you diagnosed with a qualifying condition?",
    "When were you diagnosed?",
    "Which state do you live in?",
    "Have you already signed with another law firm?",
  ],
  showCalculator: true,
  answerQuestion: "What is a mass tort lead?",
  answer:
    "A mass tort lead is a person who may qualify for a specific mass tort, such as a defective product or drug case, and has asked to speak to a law firm. Good leads are screened against the case criteria before intake. We have not published mass tort results yet.",
  pricing: LEGAL_PRICING,
  keyFacts: [
    ["Who it is for", "Plaintiff law firms building a docket for a specific mass tort."],
    ["Published result", "None yet. Our published legal results come from MVA and personal injury campaigns."],
    ...SHARED_FACTS,
  ],
  guide: {
    eyebrow: "Mass tort marketing",
    title: ["How mass tort marketing", "and advertising work"],
    paras: [
      "Mass tort marketing is different from other legal advertising because the audience is defined by the case. A campaign only works if it reaches people who used a specific product or were exposed to a specific harm, in a specific time window, and who have a qualifying diagnosis.",
      "That makes screening the heart of mass tort advertising. A qualified mass tort lead has answered questions on product use or exposure, dates, diagnosis and whether they already have a lawyer. Without that, a firm pays for volume and then spends intake time rejecting most of it.",
      "Mass tort digital advertising on Facebook and Instagram lets plaintiff law firms reach claimants at scale, then narrow them with the form. We build each tort as its own campaign, with ads and questions your firm approves, so the criteria can change as the litigation develops.",
      <>Mass tort ads are attorney advertising, so the same state bar rules apply. See <Link href="/facebook-ads-for-lawyers" className="font-bold text-purple-700 underline underline-offset-4">Facebook ads for lawyers</Link> for the rules that matter, and <Link href="/legal-lead-generation" className="font-bold text-purple-700 underline underline-offset-4">legal lead generation</Link> for how leads are delivered.</>,
    ],
    list: [
      "One campaign per tort",
      "Criteria set with your firm before launch",
      "Screening on product use, dates and diagnosis",
      "Phone verification before intake",
      "Reporting from lead to signed retainer",
      "Ads approved by your firm",
    ],
  },
  calcIntro: (
    <>
      In mass tort, the real measure is cost per signed retainer. We report leads, qualified claimants and signed cases. Note: we do not publish mass tort results yet. We will add them once campaigns complete reporting. See how we run <Link href="/facebook-ads-for-lawyers" className="font-bold text-purple-700 underline underline-offset-4">Facebook ads for lawyers</Link>.
    </>
  ),
  steps: [
    { icon: FileSearch, title: "Criteria workshop", text: "We document your tort criteria, exclusions and target states." },
    { icon: Megaphone, title: "Ads & landing pages", text: "Tort-specific ads and pages, approved by your firm before launch." },
    { icon: BadgeCheck, title: "Screening", text: "A questionnaire checks every claimant against your criteria." },
    { icon: MessageSquare, title: "Instant follow-up", text: "Qualified claimants get an SMS and email in seconds and land in your CRM." },
    { icon: Crosshair, title: "Optimize on signed cases", text: "Budget moves toward the audiences and ads producing signed retainers." },
  ],
  compliance: "Your firm reviews and approves every ad, landing page and questionnaire before launch, so they can be checked against your state bar's advertising rules. We have not yet published mass tort case studies; our published legal results come from MVA and personal injury campaigns.",
  guide2: {
    eyebrow: "Facebook advertising for mass torts",
    title: ["Mass tort Facebook ads:", "what Meta allows"],
    paras: [
      "Mass tort Facebook advertising has a second set of rules on top of the state bar: Meta's own advertising standards. Two of them shape almost every mass tort campaign.",
      "Personal attributes. Meta does not allow ads that assert or imply that the viewer has a personal attribute, including a medical condition. Copy that speaks to the viewer as if they have a diagnosis, such as asking whether they have been diagnosed with a disease, is a common reason mass tort ads are rejected. Ads that describe the product, the case and who may qualify, in neutral terms, are the safer pattern.",
      "Limited health targeting. Since January 2022 Meta has removed detailed targeting options tied to sensitive topics such as health, so you cannot target people by a condition. Mass tort campaigns lean on broad audiences, location, the creative and the screening form to find claimants who meet the criteria.",
      <>That is why screening matters more in mass torts than in any other case type: product use, dates, diagnosis and representation are checked on the form, not assumed from targeting. New to this practice area? Start with <Link href="/blog/what-is-a-mass-tort" className="font-bold text-purple-700 underline underline-offset-4">what a mass tort is</Link>. The state bar side is covered in our <Link href="/blog/attorney-advertising-rules" className="font-bold text-purple-700 underline underline-offset-4">attorney advertising rules</Link> guide, and the wider strategy on <Link href="/facebook-ads-for-lawyers" className="font-bold text-purple-700 underline underline-offset-4">Facebook ads for lawyers</Link>.</>,
    ],
    list: [
      "Describe the product and the case, not the viewer's health",
      "One campaign per tort, with its own criteria and form",
      "Screen product use, dates, diagnosis and current lawyer",
      "Your firm approves every ad against its state bar rules",
    ],
  },
  guide3: {
    eyebrow: "Vetted leads",
    title: ["Vetted mass tort leads:", "what verification covers"],
    paras: [
      "Lead sellers use words like vetted, qualified and verified for very different checks. Before you compare offers, ask exactly what was checked and when. For our campaigns, every claimant goes through these checks before reaching your intake team.",
      "What we do not do is collect or review medical records. Record retrieval and the final eligibility decision stay with your firm, because only your attorneys can decide whether a claimant fits the tort.",
    ],
    list: [
      "Criteria match: product use or exposure, dates and diagnosis, against the criteria your firm sets",
      "State: where the claimant lives, so claims match the states you take",
      "Representation: whether they already signed with another firm",
      "Phone verification: the number is confirmed before the lead is sent",
      "Exclusivity: the claimant goes only to your firm, never resold",
    ],
  },
  faqs: [
    { q: "What are vetted mass tort leads?", a: "Vetted mass tort leads are claimants who have already been checked against a tort's criteria, such as product use, dates, diagnosis, state and whether they have a lawyer, before they reach intake. Ask every provider exactly which checks were done, because the word is used loosely." },
    { q: "What are qualified mass tort leads?", a: "Qualified mass tort leads are claimants whose answers match the case criteria your firm sets, such as product use, exposure dates, diagnosis and no current lawyer. Qualified means they passed that screening. Medical records and the final eligibility decision still sit with your firm." },
    { q: "How do you run mass tort campaigns on Facebook?", a: "Run one campaign per tort in your firm's own ad account. Ads ask about product use, never about a medical condition, because Meta does not allow ads that imply the viewer has one. A short form then screens dates, diagnosis and representation before intake calls." },
    { q: "What is a mass tort?", a: "A mass tort is a legal action where many people are injured by the same product, drug or event. Each person files an individual claim, which is different from a class action, where one case represents everyone." },
    { q: "Can mass tort firms use Facebook advertising?", a: "Yes. Plaintiff firms can run mass tort Facebook advertising in their own ad account, with one campaign per tort and every claimant screened against the case criteria before intake. The firm approves every ad against its state bar rules." },
    { q: "What is a mass tort lead?", a: "A mass tort lead is a person who may qualify for a specific mass tort, such as a defective product or drug case, and has asked to speak to a law firm. A good lead has already been screened against the case criteria." },
    { q: "How does mass tort lead generation work?", a: "1. Define the case criteria with the firm. 2. Run ads to people who may qualify. 3. Screen each claimant on product use, dates, diagnosis and representation. 4. Verify the phone number. 5. Send qualified claimants to intake in real time." },
    { q: "What is mass tort lead generation?", a: "It is the process of finding people who may qualify for a specific mass tort and screening them against the case criteria before they reach a law firm's intake team." },
    { q: "Is mass tort the same as a class action?", a: "No. In a class action, one lawsuit represents the whole group. In a mass tort, each claimant has an individual case, although the cases are often handled together." },
    { q: "How much do mass tort leads cost?", a: "There is no per-lead price. Your firm pays Meta directly for ad spend in its own ad account, plus our management fee, scoped on the strategy call around your tort, target states and budget. We have not published mass tort cost figures yet, and we report cost per lead and cost per signed retainer for every campaign." },
    { q: "Are the mass tort leads exclusive?", a: "Yes. Claimants come from ads in your firm's own ad account and go only to your firm. They are never shared or resold to other firms, and your firm owns the ads, landing pages and claimant data, so the campaign keeps working for you if we stop working together." },
    { q: "Which states do you cover?", a: "Campaigns can run in any US state where your firm takes cases. Target states are agreed with your team in the criteria workshop, and the state each claimant lives in is checked in the screening questionnaire, so claimants from states outside your list are filtered out before they reach intake." },
    { q: "How are mass tort leads screened?", a: "Claimants answer questions on product use, exposure dates, diagnosis and representation. Only those who match your criteria are sent to intake." },
  ],
  faqTitle: "mass tort leads.",
  finalTitle: "Get mass tort claimants screened to your criteria",
  finalBullets: ["A campaign plan for your tort and target states", "A screening questionnaire built from your criteria", "No obligation, no long-term lock-in"],
  related: [
    { kind: "Service", title: "Facebook ads for lawyers", text: "Meta Ads for personal injury, workers' comp and mass tort practices.", href: "/facebook-ads-for-lawyers" },
    { kind: "Service", title: "Workers comp leads", text: "Injured workers screened for work injury and claim status.", href: "/workers-comp-leads" },
    { kind: "Service", title: "Exclusive MVA leads", text: "See the published MVA results behind this system.", href: "/exclusive-mva-leads" },
  ],
};

export default function MassTortLeadsPage() {
  return <LegalLeadPage c={config} />;
}

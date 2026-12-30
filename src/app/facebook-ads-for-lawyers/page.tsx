import type { Metadata } from "next";
import Link from "next/link";
import { BadgeCheck, BarChart3, Car, Crosshair, Gavel, HardHat, Megaphone, MessageSquare, Pill, Scale } from "lucide-react";
import { LegalLeadPage, type LegalLeadPageConfig } from "@/components/leads/LegalLeadPage";
import { pageMeta } from "@/lib/seo";
import { LEGAL_PRICING, SHARED_FACTS } from "@/components/leads/LegalBlocks";

const PATH = "/facebook-ads-for-lawyers";

export const metadata: Metadata = pageMeta({
  title: "Facebook Ads for Lawyers and Law Firms: Attorney Meta Ads",
  description:
    "Facebook ads for lawyers and law firms, run in your own ad account. Attorney Facebook ads with dated dashboards, real cost per lead and screened inquiries.",
  path: PATH,
});

const config: LegalLeadPageConfig = {
  path: PATH,
  crumb: "Facebook Ads for Lawyers",
  chip: "For law firms",
  h1: ["", "Facebook Ads for Lawyers", "and Law Firms That Sign Cases"],
  intro: (
    <>
      Done-for-you Facebook and Instagram ads for law firms, run in <strong className="text-stone-950">your own ad account</strong>. We build the ads, landing pages, qualification and follow-up, so your intake team talks to people with real cases, not tire-kickers.
    </>
  ),
  bullets: ["Exclusive case inquiries", "Ads your firm approves", "Live in 14 to 21 days"],
  industry: "Law firm (Facebook ads)",
  formTitle: "Get a plan for your firm",
  formSubmit: "Get my campaign plan",
  service: {
    name: "Facebook ads for lawyers and law firms",
    serviceType: "Law firm Facebook advertising",
    description: "Done-for-you Meta Ads for law firms, including personal injury, motor vehicle accident, workers' compensation and mass tort practices.",
    audience: "Law firms",
  },
  showProof: true,
  proofTitle: "Real law firm campaigns",
  proofIntro: "Real campaigns, real numbers: 530 leads in 7 days for a Texas personal injury firm, 76 MVA leads in 5 days and 203 MVA leads in 21 days. Click a result to see the Meta Ads dashboard it came from.",
  cardsEyebrow: "Practice areas",
  cardsTitle: ["Facebook ads for", "every case type"],
  cardsIntro: (
    <>
      Each case type gets its own ads, landing page and screening questions, from <Link href="/car-accident-leads" className="font-bold text-purple-700 underline underline-offset-4">car accident leads</Link> and <Link href="/exclusive-mva-leads" className="font-bold text-purple-700 underline underline-offset-4">exclusive MVA leads</Link> to <Link href="/workers-comp-leads" className="font-bold text-purple-700 underline underline-offset-4">workers comp leads</Link> and <Link href="/mass-tort-leads" className="font-bold text-purple-700 underline underline-offset-4">mass tort leads</Link>.
    </>
  ),
  cards: [
    { icon: Scale, title: "Personal injury", text: "Slip and fall, premises and other injury cases.", href: "/personal-injury-lead-generation" },
    { icon: Gavel, title: "Truck and MVA accidents", text: "Motor vehicle accident leads only your firm gets, screened fast.", href: "/exclusive-mva-leads" },
    { icon: Car, title: "Car accidents", text: "Recent-accident targeting with fast screening.", href: "/car-accident-leads" },
    { icon: HardHat, title: "Workers comp", text: "Injured workers screened on employment and injury date.", href: "/workers-comp-leads" },
    { icon: Pill, title: "Mass tort", text: "Claimants screened against your exact case criteria.", href: "/mass-tort-leads" },
    { icon: Crosshair, title: "Hidden audience research", text: "The targeting method behind our legal campaigns, step by step.", href: "/blog/find-hidden-facebook-interests" },
  ],
  qualifyTitle: ["Every inquiry screened", "before intake"],
  qualifyIntro: "Each lead answers qualifying questions before it reaches your intake team: accident date, injuries, treatment, fault and whether they already have an attorney. Phone numbers can be verified with a one-time code, so your team spends time on real cases.",
  questions: [
    "What happened, and when?",
    "Were you injured or financially harmed?",
    "Which state did it happen in?",
    "Have you already hired a lawyer?",
    "What's the best time to call you?",
  ],
  showCalculator: true,
  answerQuestion: "Do Facebook ads work for lawyers?",
  answer:
    "Yes, when the ads, screening and intake follow-up work together. Facebook and Instagram reach people shortly after an accident or injury, often before they search for a lawyer. Our published law firm campaigns include 530 leads in 7 days for a Texas personal injury firm, with every inquiry screened before intake.",
  pricing: LEGAL_PRICING,
  keyFacts: [
    ["Who it is for", "Personal injury, MVA, workers comp and mass tort law firms in the United States."],
    ["Published result", "530 leads in 7 days at $26.93 per lead for a Texas personal injury firm (June 2026)."],
    ...SHARED_FACTS,
  ],
  guide: {
    eyebrow: "Rules and case types",
    title: ["Can lawyers advertise", "on Facebook?"],
    paras: [
      "Yes. Lawyers and law firms in the United States can advertise on Facebook and Instagram. What changes from state to state is what the ad has to include and how prospects may be contacted, because each state bar sets its own attorney advertising rules.",
      <>A few examples from the official rules: Illinois and California both require an ad to name at least one lawyer or law firm responsible for it. Pennsylvania requires the city or town of the office where the lawyers principally practice. Florida requires many internet ads to be filed with The Florida Bar before they run, and a targeted social ad must begin with the word &quot;advertisement&quot;. Our guide to <Link href="/blog/attorney-advertising-rules" className="font-bold text-purple-700 underline underline-offset-4">attorney advertising rules</Link> compares five states, and we cover them in detail for <Link href="/law-firm-marketing/florida" className="font-bold text-purple-700 underline underline-offset-4">Florida</Link>, <Link href="/law-firm-marketing/chicago-il" className="font-bold text-purple-700 underline underline-offset-4">Chicago</Link>, <Link href="/law-firm-marketing/los-angeles-ca" className="font-bold text-purple-700 underline underline-offset-4">Los Angeles</Link> and <Link href="/law-firm-marketing/philadelphia-pa" className="font-bold text-purple-700 underline underline-offset-4">Philadelphia</Link>.</>,
      <>Facebook ads for personal injury lawyers work best when each case type has its own campaign. A car crash ad, a workplace injury ad and a mass tort ad speak to different people and need different screening questions. Facebook advertising for mass torts follows the same idea: one campaign per tort, with claimants screened against your criteria on our <Link href="/mass-tort-leads" className="font-bold text-purple-700 underline underline-offset-4">mass tort leads</Link> page. If you want to see how we find audiences for accident cases, watch the <Link href="/private-mastermind/personal-injury-facebook-ads" className="font-bold text-purple-700 underline underline-offset-4">personal injury Facebook ads mastermind</Link>.</>,
      <>Attorney Facebook ads are only half of the system. The other half is what happens after the click: screening, an instant reply and a fast call. That is covered on our <Link href="/legal-intake" className="font-bold text-purple-700 underline underline-offset-4">legal intake</Link> page, and search campaigns are covered under <Link href="/google-ads-for-lawyers" className="font-bold text-purple-700 underline underline-offset-4">Google Ads for lawyers</Link>.</>,
    ],
    list: [
      "Name the responsible lawyer or firm in every ad",
      "Never promise or predict a case outcome",
      "Use disclaimers with past results and testimonials",
      "Check your state's filing and labeling rules before launch",
      "Run one campaign per case type",
      "Screen every lead before intake calls",
    ],
  },
  guide2: {
    eyebrow: "Step by step",
    title: ["How to set up Facebook ads", "for a law firm"],
    paras: [
      "Most attorney Facebook ads fail for the same few reasons: one ad for every case type, a form with no questions, and leads that wait hours for a call. This is the setup we use for law firm Facebook advertising, in order.",
      "1. Pick one case type and one area. A car accident campaign in one metro is easier to judge than a general injury ad across a state. Each case type gets its own campaign, ad, form and budget.",
      "2. Choose the Leads objective. Meta lets the lead come in through an Instant Form inside Facebook or through a landing page on your site. Instant Forms bring more volume; the Higher intent form type adds a review step that cuts accidental submissions. A landing page gives you more room to screen and explain, and needs the Meta pixel and Conversions API to report leads back to Meta.",
      "3. Add screening questions. Ask what happened, when, where, whether the person was hurt and treated, and whether they already have a lawyer. Every question costs some volume and saves intake time.",
      "4. Target by location first. In January 2022 Meta removed detailed targeting options tied to sensitive topics such as health, so injury interests are limited. Most of the targeting now comes from location, broad audiences, the creative itself and the screening questions.",
      "5. Write ads that follow your state's rules. Name the responsible lawyer or firm, never promise a result, and add any label your state requires. Your firm approves every ad before launch.",
      "6. Follow up in minutes. Send an instant text, then call. A lead from Facebook was often not searching for a lawyer an hour earlier, so speed matters more than it does with search ads.",
      <>7. Judge the campaign on signed cases. Mark every lead with an outcome, then divide spend by signed cases. Our <Link href="/cost-per-signed-case-calculator" className="font-bold text-purple-700 underline underline-offset-4">cost per signed case calculator</Link> does the math, and our <Link href="/blog/facebook-ads-for-personal-injury-lawyers" className="font-bold text-purple-700 underline underline-offset-4">Facebook ads for personal injury lawyers</Link> guide goes deeper on each step.</>,
    ],
    list: [
      "Instant Form: more leads, less screening, fast to launch",
      "Higher intent Instant Form: a review step before submit",
      "Landing page: more screening and trust, needs pixel and Conversions API",
      "Same rule for all three: reply in minutes and track signed cases",
    ],
  },
  guide3: {
    eyebrow: "Cost and choosing an agency",
    title: ["How much do Facebook ads", "cost for lawyers?"],
    paras: [
      "Facebook ads for lawyers have two costs: the ad spend you pay Meta and the fee for whoever runs the campaign. With us, the ad spend goes straight to Meta from your firm's own ad account, and our management fee is scoped on the strategy call. There is no per-lead price and no markup on ad spend.",
      "Our published law firm campaigns ran at $17.13 per lead (76 MVA leads in 5 days on $1,301.63 of spend), $18.69 per lead (203 MVA leads in 21 days across 5 campaigns) and $26.93 per lead (530 leads in 7 days for a Texas personal injury firm on $14,270 of spend). Cost per lead moves with the state, the case type, how tight the screening is and how many firms compete for the same people.",
      <>The number to plan around is cost per signed case: ad spend divided by the cases your firm signs. Enter your own numbers in the <Link href="/cost-per-signed-case-calculator" className="font-bold text-purple-700 underline underline-offset-4">cost per signed case calculator</Link>, and see <Link href="/blog/law-firm-advertising-examples" className="font-bold text-purple-700 underline underline-offset-4">law firm advertising examples</Link> for the ad structure behind these results.</>,
      "If you are comparing Facebook ad agencies for lawyers, ask each one the questions below. The answers show who owns your data, how leads are screened and whether you can check the results yourself.",
    ],
    list: [
      "Do the ads run in our firm's own ad account?",
      "Are leads exclusive, or sold to other firms too?",
      "Can we see dated dashboards from real law firm campaigns?",
      "Do you report cost per signed case, not only cost per lead?",
      "Who approves each ad against our state bar rules?",
      "How fast does a new lead get a text and a call?",
    ],
  },
  showCostTable: true,
  calcIntro: (
    <>
      Cost per lead is only the first number. What matters is cost per signed case, which depends on screening, speed to contact and intake quality. We report both, and our <Link href="/tracking-and-attribution" className="font-bold text-purple-700 underline underline-offset-4">tracking and attribution</Link> setup ties each signed case back to the ad that produced it. For{" "}
      <Link href="/personal-injury-lead-generation" className="font-bold text-purple-700 underline underline-offset-4">personal injury lead generation</Link>, enter your own numbers below.
    </>
  ),
  steps: [
    { icon: Crosshair, title: "Strategy call", text: "Strategy call on case types, areas and intake capacity." },
    { icon: Megaphone, title: "Ads & landing pages", text: "Ads and landing pages built for each case type." },
    { icon: BadgeCheck, title: "Screening forms", text: "Screening forms built for each case type." },
    { icon: MessageSquare, title: "Real-time delivery", text: "Leads delivered in real time with instant text follow-up." },
    { icon: BarChart3, title: "Optimize on signed cases", text: "Weekly optimization based on signed cases." },
  ],
  compliance: "Your firm reviews and approves every ad and landing page before launch, so they can be checked against your state bar's attorney advertising rules.",
  faqs: [
    { q: "Do Facebook ads work for lawyers?", a: "Yes. Facebook and Instagram reach people shortly after an accident or injury, often before they search for a lawyer. With strong screening and fast intake, they can produce signed cases at a predictable cost." },
    { q: "Can lawyers advertise on Facebook?", a: "Yes. Lawyers in the US can advertise on Facebook, but ads must follow their state bar's advertising rules, which can cover claims, testimonials and disclaimers. Campaigns should be reviewed with those rules in mind." },
    { q: "How do I run Facebook ads for a law firm?", a: "Choose a case type, build an ad and a landing page for it, add screening questions, connect leads to your intake team in real time and track which leads become signed cases." },
    { q: "How much do Facebook ads cost for lawyers?", a: "Your firm pays Meta directly for ad spend, plus a management fee scoped on the strategy call. Our published law firm campaigns ran at $17.13 to $26.93 per lead. Cost varies by state, case type, screening and competition, so plan around cost per signed case." },
    { q: "How do I choose a Facebook ad agency for lawyers?", a: "Ask whether the ads run in your firm's own ad account, whether leads are exclusive, whether they can show dated dashboards from real law firm campaigns, and whether they report cost per signed case. Your firm should approve every ad before it runs." },
    { q: "What types of law firms benefit most from Facebook ads?", a: "Personal injury, motor vehicle accident, workers comp, mass tort, family law and immigration firms often see strong results because their clients make decisions quickly after an event." },
    { q: "Is Facebook advertising effective for lawyers and law firms?", a: "It can be, when each case type has its own campaign and every lead is screened and called fast. Our published law firm campaigns include 530 leads in 7 days at $26.93 per lead for a Texas personal injury firm. Judge it on cost per signed case, not cost per lead." },
    { q: "Can plaintiff law firms run mass tort Facebook advertising?", a: "Yes. Mass tort Facebook advertising works best with one campaign per tort and screening on product use, dates, diagnosis and representation before intake. We do not publish mass tort results yet." },
    { q: "Is Facebook PPC worth it for lawyers?", a: "It can be, but Facebook is not pay per click in the way Google search ads are. Most law firm campaigns use the Leads objective, where Meta charges for impressions and optimizes for form submissions. Judge it on cost per lead and cost per signed case, not cost per click." },
    { q: "Is Facebook marketing for lawyers the same as Facebook ads?", a: "Not quite. Facebook marketing includes free posts on your firm's page as well as paid ads. Organic posts build trust with people who already follow you, while paid ads with screening forms reach new people in your area and are what produce a steady flow of case inquiries." },
    { q: "Are Facebook leads exclusive to my firm?", a: "Yes. Campaigns run in your own ad account, so leads come only to you and are not resold." },
  ],
  faqTitle: "Facebook ads for lawyers.",
  finalTitle: "Get a Facebook ads plan for your firm",
  finalBullets: ["Practice areas and states with the best opportunity", "What a realistic cost per lead looks like for your firm", "No obligation, no long-term lock-in"],
  related: [
    { kind: "Service", title: "Exclusive MVA leads", text: "Car, motorcycle and truck accident leads only your firm gets.", href: "/exclusive-mva-leads" },
    { kind: "Service", title: "Personal injury lead generation", text: "The full done-for-you lead system for PI firms.", href: "/personal-injury-lead-generation" },
    { kind: "Guide", title: "How to find hidden Facebook interests", text: "The targeting workflow behind our legal campaigns.", href: "/blog/find-hidden-facebook-interests" },
  ],
};

export default function FacebookAdsForLawyersPage() {
  return <LegalLeadPage c={config} />;
}

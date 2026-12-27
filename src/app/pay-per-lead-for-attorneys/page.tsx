import type { Metadata } from "next";
import Link from "next/link";
import { Database, Eye, Gauge, PhoneIncoming, Repeat, Share2, ShieldCheck, Wallet } from "lucide-react";
import { PillarPage, type PillarPageConfig } from "@/components/leads/PillarPage";
import { pageMeta } from "@/lib/seo";

const PATH = "/pay-per-lead-for-attorneys";
const A = "font-bold text-purple-700 underline underline-offset-4";

export const metadata: Metadata = pageMeta({
  title: "Pay Per Lead for Attorneys: Pricing and What to Ask",
  description:
    "Pay per lead for attorneys explained: how pricing works, what a contract should say, shared vs exclusive leads, and how it compares with your own campaigns.",
  path: PATH,
});

const config: PillarPageConfig = {
  path: PATH,
  updated: "2026-11-30",
  parent: ["Legal Lead Generation", "/legal-lead-generation"],
  crumb: "Pay Per Lead for Attorneys",
  chip: "Lead pricing models",
  h1: ["", "Pay Per Lead for Attorneys:", "How It Works and What to Check"],
  intro: (
    <>
      Pay per lead is the most common way law firms first buy leads. It is simple to budget, but the price of one lead tells you little about what a signed client costs. This page explains how attorney pay per lead works, where it fits and how it compares with owning the campaign in <strong className="text-stone-950">your own ad account</strong>.
    </>
  ),
  answerQuestion: "What is pay per lead for attorneys?",
  answer:
    "Pay per lead for attorneys is a pricing model where a law firm pays a set price for each lead a vendor delivers, instead of paying for advertising directly. The vendor runs the ads and owns the source. Leads can be shared with several firms or exclusive to one. The firm pays whether or not the lead becomes a client.",
  bullets: ["4 pricing models compared", "Shared vs exclusive", "Cost per signed case"],
  industry: "Legal pay per lead",
  formTitle: "Compare it with your own campaign",
  service: {
    name: "Pay per lead for attorneys",
    serviceType: "Legal lead generation pricing models",
    description: "An explanation of pay per lead for attorneys, with a comparison of pay per lead, pay per call, pay per signed case and campaigns in the firm's own ad account.",
  },
  proofTitle: "What our own campaigns cost per lead",
  proofIntro:
    "We do not sell leads per lead. For comparison, these are lead costs from our published campaigns in clients' own ad accounts: $17.13, $18.69 and $26.93 per lead. Click a result for the dashboard.",
  sections: [
    {
      id: "who",
      eyebrow: "Who it suits",
      title: ["Who pay per lead", "is for"],
      paras: [
        "Pay per lead suits firms that want to test a case type quickly, have no time to build campaigns and can call new leads the moment they arrive. It is a weaker fit for firms that want to own their marketing or that have been burned by shared leads.",
      ],
      list: [
        "Firms testing a new practice area before investing in it",
        "Firms that need leads this week, not next month",
        "Firms with an intake team that calls instantly",
        "Firms comfortable with the vendor owning the source",
      ],
    },
    {
      id: "how",
      eyebrow: "How it works",
      title: ["How does legal pay per lead", "work?"],
      paras: [
        "The mechanics are the same across most legal lead vendors. The details that matter are in steps 3 and 5: how the lead is screened, and what happens when a lead is bad.",
      ],
      steps: [
        { title: "You set criteria", text: "Case type, states or counties, and sometimes a daily or monthly cap on leads." },
        { title: "The vendor advertises", text: "The vendor runs its own ads and pages. You usually do not see them." },
        { title: "A person fills in a form", text: "The form may ask a few screening questions, or only for contact details." },
        { title: "The lead is delivered", text: "By email, text or into your CRM, to your firm alone or to several firms." },
        { title: "You are billed per lead", text: "At the agreed price, with a return policy that varies by vendor." },
        { title: "Your team calls", text: "Signing the client is up to your intake team and how fast they respond." },
      ],
    },
    {
      id: "models",
      eyebrow: "Pricing models",
      title: ["Pay per lead vs pay per call vs", "pay per signed case"],
      paras: [
        "Legal leads are sold under four main models. The right one depends on how much risk you want to carry and how much of the source you want to own.",
      ],
      table: {
        caption: "Legal lead pricing models compared",
        head: ["Model", "What you pay for", "Who owns the ads and data", "Main risk"],
        rows: [
          ["Pay per lead", "Each form lead delivered", "The vendor", "Paying for leads that never sign"],
          ["Pay per call", "Each phone call over a set length", "The vendor", "Paying for calls that are not cases"],
          ["Pay per signed case", "Each signed client or retainer", "The provider", "The highest price per case"],
          ["Your own campaigns", "Ad spend, plus a management fee if you use an agency", "Your firm", "Setup time and the need for fast intake"],
        ],
      },
    },
    {
      id: "check",
      eyebrow: "Before you sign",
      title: ["What should attorneys check before", "buying leads per lead?"],
      paras: [
        <>These points decide whether a low price per lead is a good deal. Our full checklist is in <Link href="/blog/how-to-choose-a-legal-lead-generation-company" className={A}>how to choose a legal lead generation company</Link>.</>,
      ],
      cards: [
        { icon: Share2, title: "Shared or exclusive", text: "Ask in writing whether the lead is sold to other firms, and how many." },
        { icon: ShieldCheck, title: "Screening", text: "Ask which questions every lead answers before you are billed." },
        { icon: PhoneIncoming, title: "Delivery speed", text: "A lead delivered an hour late has often spoken to another firm." },
        { icon: Repeat, title: "Returns", text: "Ask what counts as a bad lead and how credits work." },
        { icon: Database, title: "Ownership", text: "Ask what you keep if you stop: usually nothing but the leads you bought." },
        { icon: Eye, title: "Compliance", text: "Ask to see the ads, since they are attorney advertising under your name." },
      ],
    },
    {
      id: "alternative",
      eyebrow: "The alternative",
      title: ["Pay per lead vs running", "your own campaigns"],
      paras: [
        "With your own campaigns you pay for advertising, not for leads. The ads run in your firm's ad account, every lead is exclusive, and the account history and data stay with you. The trade-off is 14 to 21 days of setup and the same need for fast follow-up.",
        <>To compare the two fairly, use cost per signed case. Enter your own numbers in the <Link href="/cost-per-signed-case-calculator" className={A}>cost per signed case calculator</Link>. If owning the source fits your firm, see <Link href="/legal-lead-generation" className={A}>legal lead generation</Link> and <Link href="/personal-injury-lead-generation" className={A}>personal injury lead generation</Link>.</>,
      ],
      cards: [
        { icon: Wallet, title: "What you pay", text: "Ad spend directly to the platform, plus a management fee." },
        { icon: Database, title: "What you keep", text: "The ad account, creative, forms and lead data." },
        { icon: Gauge, title: "What you measure", text: "Cost per lead and cost per signed case, by campaign." },
      ],
    },
  ],
  pricing: [
    "We do not sell leads on a pay per lead basis.",
    "In our model you pay Meta directly for ad spend in your firm's own ad account, plus a management fee scoped on the strategy call.",
    "Leads from your campaigns are never shared or resold, and your firm owns the ads, pages and data.",
    "In our published campaigns, that worked out to $17.13 to $26.93 per lead. Your cost depends on your state, case types and intake speed.",
  ],
  faqs: [
    { q: "What is pay per lead for attorneys?", a: "It is a pricing model where a law firm pays a fixed price for every lead a vendor delivers. The vendor runs the advertising and owns the lead source. The firm is billed for each lead whether or not that person becomes a client, so results depend heavily on lead quality and follow-up speed." },
    { q: "How much do attorneys pay per lead?", a: "Prices vary widely by case type, state, exclusivity and how well leads are screened, so we do not quote vendor prices. For comparison, our own published campaigns, run in clients' ad accounts, cost $17.13 to $26.93 per lead. The number that matters is cost per signed case." },
    { q: "What should a pay per lead contract for attorneys include?", a: "Put the key terms in writing: the case types and areas you will pay for, whether each lead is exclusive or shared and with how many firms, the screening questions every lead must answer, how fast leads are delivered, what counts as a bad lead and how credits work, any monthly cap, and how you can cancel." },
    { q: "Is pay per lead legal for lawyers?", a: "Lawyers can generally pay for advertising and lead generation, but each state bar regulates how. Rules cover what the ads say, how leads are obtained and how the provider is paid. Illinois, for example, addresses lead generators directly in its Rule 7.2. Check your own state bar's rules before you sign." },
    { q: "What is the difference between pay per lead and pay per call?", a: "With pay per lead you pay for each form submission that meets the agreed criteria. With pay per call you pay for each inbound phone call that lasts longer than a set time. Calls are often warmer, but you still pay for calls that turn out not to be cases." },
    { q: "Are shared leads worth buying?", a: "They can be, for a firm that calls within seconds and wants low-cost volume. The same person is contacted by several firms, so the first good conversation usually wins. Compare shared and exclusive leads on what each signed case costs, not on the price of one lead." },
    { q: "Do you offer pay per lead?", a: "No. We run Facebook and Instagram campaigns in your firm's own ad account. You pay Meta for the ad spend and pay us a management fee. Every lead goes only to your firm, and the ad account, creative and data remain yours if we stop working together." },
  ],
  faqTitle: "pay per lead.",
  finalTitle: "See what your own campaign would cost per case",
  finalBullets: ["A side-by-side with what you pay per lead today", "A campaign plan for your case types and states", "No obligation, no long-term lock-in"],
  related: [
    { kind: "Service", title: "Legal lead generation", text: "Exclusive attorney leads from your own campaigns.", href: "/legal-lead-generation" },
    { kind: "Guide", title: "PI lead generation companies compared", text: "4 provider types, 8 criteria and honest trade-offs.", href: "/best-personal-injury-lead-generation-companies" },
    { kind: "Guide", title: "Cost per signed case calculator", text: "Work out what each signed client really costs.", href: "/cost-per-signed-case-calculator" },
  ],
};

export default function PayPerLeadForAttorneysPage() {
  return <PillarPage c={config} />;
}

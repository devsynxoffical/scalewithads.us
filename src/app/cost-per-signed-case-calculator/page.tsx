import type { Metadata } from "next";
import Link from "next/link";
import { Filter, Gauge, Layers, PhoneCall, ShieldCheck, Timer } from "lucide-react";
import { PillarPage, type PillarPageConfig } from "@/components/leads/PillarPage";
import { CaseCostCalculator } from "@/components/leads/Calculators";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL, pageMeta } from "@/lib/seo";

const PATH = "/cost-per-signed-case-calculator";
const A = "font-bold text-purple-700 underline underline-offset-4";

export const metadata: Metadata = pageMeta({
  title: "Cost Per Signed Case Calculator for Law Firms",
  description:
    "Free cost per signed case calculator for law firms. Enter your price per lead, lead volume and sign rate to see what each signed client really costs.",
  path: PATH,
});

const config: PillarPageConfig = {
  path: PATH,
  updated: "2026-12-24",
  parent: ["Legal Lead Generation", "/legal-lead-generation"],
  crumb: "Cost Per Signed Case Calculator",
  chip: "Free tool for law firms",
  h1: ["", "Cost Per Signed Case Calculator", "for Law Firms"],
  intro: (
    <>
      Price per lead is the number vendors quote. Cost per signed case is the number that decides whether a lead source makes money. Use the free calculator below with <strong className="text-stone-950">your own figures</strong> to see what each signed client costs, and how much a better sign rate changes it.
    </>
  ),
  answerQuestion: "How do you calculate cost per signed case?",
  answer:
    "Divide what you spent on a lead source by the number of cases you signed from it in the same period. For example, 50 leads at $100 each is $5,000. If 7 percent sign, that is 3.5 cases, so each signed case costs about $1,429. The same result comes from dividing the price per lead by the sign rate.",
  bullets: ["Free, no sign-up", "Uses your own numbers", "Works for any lead source"],
  industry: "Cost per signed case calculator",
  formTitle: "Want a lower cost per case?",
  service: {
    name: "Cost per signed case calculator for law firms",
    serviceType: "Free legal marketing calculator",
    description: "A free calculator that shows a law firm's cost per signed case from its price per lead, monthly lead volume and sign rate.",
  },
  tool: (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Cost Per Signed Case Calculator",
          url: `${SITE_URL}${PATH}`,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Any",
          description: "Calculates a law firm's cost per signed case from price per lead, lead volume and sign rate.",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          provider: { "@id": `${SITE_URL}/#organization` },
        }}
      />
      <section id="calculator" aria-labelledby="calculator-heading" className="scroll-mt-24 pb-16 sm:pb-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 id="calculator-heading" className="text-center text-3xl sm:text-5xl font-black text-stone-950 tracking-tight uppercase font-hero leading-[1.05]">
            The <span className="animate-purple-gradient font-hero">calculator</span>
          </h2>
          <p className="mt-4 text-center text-[16px] sm:text-lg text-stone-600 max-w-2xl mx-auto">Move the sliders to match your firm. Nothing you enter is saved or sent anywhere.</p>
          <div className="mt-10"><CaseCostCalculator /></div>
        </div>
      </section>
    </>
  ),
  proofTitle: "Lead costs from our published campaigns",
  proofIntro:
    "For reference when you fill in the calculator: our published campaigns in clients' own ad accounts cost $17.13, $18.69 and $26.93 per lead. Sign rates are your firm's own and are not published here.",
  sections: [
    {
      id: "formula",
      eyebrow: "The formula",
      title: ["The cost per signed case", "formula"],
      paras: [
        "The calculator uses three inputs and two simple formulas. You can check it by hand or build the same thing in a spreadsheet.",
        "Cost per signed case = total spend on the lead source, divided by the number of cases signed from it. Total spend = price per lead multiplied by number of leads. Signed cases = number of leads multiplied by your sign rate.",
      ],
      table: {
        caption: "Inputs and outputs of the cost per signed case calculator",
        head: ["Term", "What it means", "Where to find it"],
        rows: [
          ["Price per lead", "What you pay for one lead, or ad spend divided by leads", "Vendor invoice or ad account"],
          ["Leads per month", "How many leads you received", "CRM or vendor report"],
          ["Sign rate", "Signed cases divided by leads, as a percentage", "Your intake records"],
          ["Total spend", "Price per lead times leads", "Calculated"],
          ["Cost per signed case", "Total spend divided by signed cases", "Calculated"],
        ],
      },
    },
    {
      id: "example",
      eyebrow: "Worked example",
      title: ["A worked example of", "cost per signed case"],
      paras: [
        "These are example numbers to show the method, not results or benchmarks. Replace them with your own.",
      ],
      steps: [
        { title: "Spend", text: "50 leads at $100 each comes to $5,000 for the month." },
        { title: "Signed cases", text: "At a 7 percent sign rate, 50 leads produce 3.5 signed cases." },
        { title: "Cost per case", text: "$5,000 divided by 3.5 is about $1,429 per signed case." },
        { title: "Change the sign rate", text: "At 12 percent, the same 50 leads produce 6 signed cases." },
        { title: "New cost per case", text: "$5,000 divided by 6 is about $833 per signed case." },
        { title: "What changed", text: "The price per lead stayed the same. Only the share that signed moved." },
      ],
    },
    {
      id: "improve",
      eyebrow: "Improve the number",
      title: ["How do you lower your", "cost per signed case?"],
      paras: [
        <>There are only two levers: pay less per lead, or sign more of the leads you already pay for. The second is usually easier to move. Each idea below is covered in more depth on our <Link href="/legal-intake" className={A}>legal intake</Link> page.</>,
      ],
      cards: [
        { icon: Timer, title: "Call faster", text: "An instant text and a call within minutes reaches people before another firm does." },
        { icon: ShieldCheck, title: "Use exclusive leads", text: "A lead only your firm is calling is easier to sign than a shared one." },
        { icon: Filter, title: "Screen before the call", text: "Qualifying questions remove people your firm cannot help." },
        { icon: Layers, title: "Split by case type", text: "Separate campaigns show which case types sign and which waste budget." },
        { icon: PhoneCall, title: "Follow up more than once", text: "Leads you did not reach on the first call are still worth a second and third try." },
        { icon: Gauge, title: "Track every outcome", text: "You cannot improve a sign rate you do not measure." },
      ],
    },
    {
      id: "compare",
      eyebrow: "Compare sources",
      title: ["Why is cost per signed case better than", "cost per lead?"],
      paras: [
        "Cost per lead only measures the top of the funnel. A source with cheap leads that rarely sign can cost more per client than a source with expensive leads that sign often. Cost per signed case puts every source on the same scale.",
        <>Run the calculator once for each source you use, such as a vendor, search ads and social ads, and compare the results. Our guides on <Link href="/pay-per-lead-for-attorneys" className={A}>pay per lead for attorneys</Link> and <Link href="/blog/how-much-do-personal-injury-leads-cost" className={A}>how much personal injury leads cost</Link> explain the pricing models behind the numbers.</>,
      ],
      list: [
        "Cheap leads with a low sign rate can be the most expensive",
        "Exclusive leads can cost more each and still cost less per case",
        "Compare sources over the same time period",
        "Count only cases that actually signed",
      ],
    },
    {
      id: "lead-cost",
      eyebrow: "Lead cost",
      title: ["What does a", "legal lead cost?"],
      paras: [
        "A legal lead can cost a few dollars or several hundred, depending on the case type, the state, the channel and whether the lead is shared or exclusive. Serious injury cases in competitive cities cost the most to reach.",
        <>In our own published Meta ads campaigns for law firms, leads cost $17.13 (76 MVA leads in 5 days), $18.69 (203 MVA leads in 21 days) and $26.93 (530 leads in 7 days for a Texas personal injury firm). Those are results from specific campaigns, not a quote for yours. Put your own price per lead into the calculator above, and see <Link href="/facebook-ads-for-lawyers" className={A}>Facebook ads for lawyers</Link> for how those campaigns were run.</>,
      ],
      list: [
        "Case type: serious injury and truck cases cost more to reach than minor ones",
        "State and city: more competing firms means higher prices",
        "Exclusive or shared: a lead sold to one firm costs more than a shared one",
        "Screening: more qualifying questions mean fewer, better leads",
      ],
    },
    {
      id: "good-cost",
      eyebrow: "Benchmarks",
      title: ["What is a good", "cost per signed case?"],
      paras: [
        "A good cost per signed case is one your firm can afford with room to spare. Work it out from your own numbers rather than from someone else's benchmark:",
        "Take the average fee your firm earns from that case type, then decide what share of it you are willing to spend to sign the client. The fee multiplied by that share is your highest acceptable cost per signed case. Anything below it makes money; anything above it needs a better sign rate or a cheaper source.",
      ],
      steps: [
        { title: "1. Average fee", text: "What your firm earns, on average, from one case of this type." },
        { title: "2. Marketing share", text: "The share of that fee you are willing to spend to sign the client." },
        { title: "3. Your limit", text: "Fee multiplied by that share is your highest acceptable cost per signed case." },
        { title: "4. Compare", text: "Run the calculator for each source and keep the ones below your limit." },
      ],
    },
    {
      id: "who",
      eyebrow: "Who it is for",
      title: ["Who should use", "this calculator"],
      paras: [
        <>Any firm that pays for leads or advertising can use it. If you would like the number lowered for you, see <Link href="/personal-injury-lead-generation" className={A}>personal injury lead generation</Link> and <Link href="/legal-lead-generation" className={A}>legal lead generation</Link>.</>,
      ],
      list: [
        "Personal injury firms comparing lead vendors",
        "Firms deciding between buying leads and running ads",
        "Marketing managers reporting to partners",
        "Agencies that advertise for attorneys",
      ],
    },
  ],
  pricing: [
    "The calculator is free to use, with no sign-up.",
    "If you work with us, you pay Meta directly for ad spend in your firm's own ad account, plus a management fee scoped on the strategy call.",
    "Leads from your campaigns are never shared or resold.",
    "We report cost per lead and cost per signed case, so you can check our numbers with this same calculator.",
  ],
  faqs: [
    { q: "What is cost per signed case?", a: "Cost per signed case is the total amount a law firm spends on a lead source divided by the number of clients it signs from that source in the same period. It includes every lead you paid for, signed or not, so it shows what one new client really costs." },
    { q: "How do you calculate cost per signed case?", a: "Multiply your price per lead by the number of leads to get total spend. Multiply the number of leads by your sign rate to get signed cases. Then divide total spend by signed cases. A shortcut gives the same answer: divide the price per lead by the sign rate." },
    { q: "What is a good cost per signed case?", a: "There is no single good number. It depends on your case type, your state and what a typical case is worth to your firm. A cost that is fine for a serious injury case may be too high for a small claim. Compare it with your own average case value." },
    { q: "How much does a legal lead cost?", a: "It depends on the case type, state, channel and whether the lead is exclusive. In our own published Meta ads campaigns for law firms, leads cost $17.13, $18.69 and $26.93 each. Compare sources on cost per signed case, not on price per lead alone." },
    { q: "What is a sign rate?", a: "The sign rate is the share of leads that become signed clients, shown as a percentage. If your firm receives 100 leads in a month and signs 8 of them, the sign rate is 8 percent. It reflects lead quality, screening and how quickly your intake team follows up." },
    { q: "Does the calculator work for Google and Facebook ads?", a: "Yes. For advertising, use your cost per lead in place of a vendor's price: divide the month's ad spend, plus any agency fee, by the number of leads. The rest of the calculation is the same, which makes it a fair way to compare channels and vendors." },
    { q: "Is the calculator free, and do you store my numbers?", a: "The calculator is free and needs no sign-up. It runs in your browser, and the figures you enter are not saved or sent to us. If you want us to review your numbers with you, use the form on this page to request a call." },
  ],
  faqTitle: "cost per signed case.",
  finalTitle: "Want a lower cost per signed case?",
  finalBullets: ["A review of your current lead sources and sign rate", "A campaign plan for your case types and states", "No obligation, no long-term lock-in"],
  related: [
    { kind: "Guide", title: "Pay per lead for attorneys", text: "How the model works and what to check.", href: "/pay-per-lead-for-attorneys" },
    { kind: "Guide", title: "How much do personal injury leads cost?", text: "Pricing models and our published numbers.", href: "/blog/how-much-do-personal-injury-leads-cost" },
    { kind: "Service", title: "Legal intake", text: "The follow-up system that raises sign rates.", href: "/legal-intake" },
  ],
};

export default function CostPerSignedCaseCalculatorPage() {
  return <PillarPage c={config} />;
}

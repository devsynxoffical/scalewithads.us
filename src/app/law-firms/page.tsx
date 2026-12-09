import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, Briefcase, CheckCircle2, Globe, MapPin, Scale, ShieldCheck } from "lucide-react";
import { FloatingNavbar } from "@/components/redesign/FloatingNavbar";
import { FaqSection } from "@/components/redesign/FaqSection";
import { EditorialFooter } from "@/components/redesign/EditorialFooter";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/seo/RelatedResources";
import { LeadForm } from "@/components/leads/LeadForm";
import { LEGAL_FORM_NOTE } from "@/components/leads/LegalLeadPage";
import type { Faq } from "@/lib/faqs";
import { SITE_URL, breadcrumbJsonLd, faqJsonLd, pageMeta, webPageJsonLd } from "@/lib/seo";

const PATH = "/law-firms";
const UPDATED = "2026-12-07";
const A = "font-semibold text-purple-700 underline decoration-purple-300 underline-offset-4 hover:decoration-purple-700";

export const metadata: Metadata = pageMeta({
  title: "Meta Ads Agency for Law Firms: Services, Case Leads and Guides",
  description:
    "Scale With Ads runs Meta ads for law firms in the firm's own ad account. Every law firm service, case lead type, market, guide and tool in one place.",
  path: PATH,
});

type Item = { title: string; text: string; href: string };
type Group = { id: string; icon: typeof Scale; eyebrow: string; title: string; intro: string; items: Item[] };

const GROUPS: Group[] = [
  {
    id: "services",
    icon: Briefcase,
    eyebrow: "Services",
    title: "Marketing services for law firms",
    intro: "How campaigns are planned, run, followed up and measured.",
    items: [
      { title: "Law firm marketing", text: "Meta ads, intake and follow-up for law firms.", href: "/law-firm-marketing" },
      { title: "Law firm digital marketing", text: "Paid social, search, landing pages and tracking working together.", href: "/law-firm-digital-marketing" },
      { title: "Law firm advertising", text: "Where law firms advertise and what each channel costs.", href: "/law-firm-advertising" },
      { title: "Personal injury lawyer marketing", text: "The full marketing system for PI firms.", href: "/personal-injury-marketing" },
      { title: "Facebook ads for lawyers", text: "Done-for-you Facebook and Instagram ads in your own account.", href: "/facebook-ads-for-lawyers" },
      { title: "Google Ads for lawyers", text: "Case-type search campaigns, call tracking and negative keywords.", href: "/google-ads-for-lawyers" },
      { title: "Legal intake", text: "Fast follow-up and screening behind every lead.", href: "/legal-intake" },
      { title: "Tracking and attribution", text: "Each signed case tied back to the ad that produced it.", href: "/tracking-and-attribution" },
    ],
  },
  {
    id: "case-leads",
    icon: Scale,
    eyebrow: "Case leads",
    title: "Exclusive leads by case type",
    intro: "Each case type runs as its own campaign with its own screening questions.",
    items: [
      { title: "Legal lead generation", text: "Exclusive attorney leads, screened and verified.", href: "/legal-lead-generation" },
      { title: "Personal injury lead generation", text: "The done-for-you lead system for PI firms.", href: "/personal-injury-lead-generation" },
      { title: "Exclusive MVA leads", text: "Motor vehicle accident leads only your firm gets.", href: "/exclusive-mva-leads" },
      { title: "Car accident leads", text: "Auto accident inquiries screened for fault and injury.", href: "/car-accident-leads" },
      { title: "Truck accident leads", text: "Commercial vehicle crash inquiries for PI firms.", href: "/truck-accident-leads" },
      { title: "Motorcycle accident leads", text: "Rider injury inquiries screened before intake.", href: "/motorcycle-accident-leads" },
      { title: "Slip and fall leads", text: "Premises injury inquiries screened on where and when.", href: "/slip-and-fall-leads" },
      { title: "Workers comp leads", text: "Injured workers screened for work injury and claim status.", href: "/workers-comp-leads" },
      { title: "Mass tort leads", text: "Claimants screened against your tort criteria.", href: "/mass-tort-leads" },
    ],
  },
  {
    id: "markets",
    icon: MapPin,
    eyebrow: "Markets",
    title: "Law firm marketing by market",
    intro: "Local pages for the states and cities we write about in detail.",
    items: [
      { title: "Florida", text: "Law firm marketing for Florida firms.", href: "/law-firm-marketing/florida" },
      { title: "Miami", text: "Law firm marketing in Miami, FL.", href: "/law-firm-marketing/miami-fl" },
      { title: "Chicago", text: "Law firm marketing in Chicago, IL.", href: "/law-firm-marketing/chicago-il" },
      { title: "Los Angeles", text: "Law firm marketing in Los Angeles, CA.", href: "/law-firm-marketing/los-angeles-ca" },
      { title: "Philadelphia", text: "Law firm marketing in Philadelphia, PA.", href: "/law-firm-marketing/philadelphia-pa" },
    ],
  },
  {
    id: "international",
    icon: Globe,
    eyebrow: "International",
    title: "Law firm marketing outside the US",
    intro: "The US is our main market. These pages cover the advertising rules and markets for firms in other countries.",
    items: [
      { title: "United Kingdom", text: "SRA publicity rules, the referral fee ban and how Meta ads fit.", href: "/law-firm-marketing/uk" },
      { title: "Australia", text: "Uniform Law, Queensland limits and state by state differences.", href: "/law-firm-marketing/australia" },
      { title: "Canada", text: "Law society marketing rules and provincial differences.", href: "/law-firm-marketing/canada" },
      { title: "Germany", text: "BRAO and BORA advertising rules for German firms.", href: "/law-firm-marketing/germany" },
      { title: "UAE", text: "Advertising for law firms in Dubai and across the UAE.", href: "/law-firm-marketing/uae" },
    ],
  },
  {
    id: "guides",
    icon: BookOpen,
    eyebrow: "Guides and tools",
    title: "Guides, comparisons and tools",
    intro: "Free resources for comparing lead sources and planning budgets.",
    items: [
      { title: "Cost per signed case calculator", text: "Work out what a signed case costs from your own numbers.", href: "/cost-per-signed-case-calculator" },
      { title: "Facebook ads vs Google Ads for lawyers", text: "Which channel fits which case type and budget.", href: "/facebook-ads-vs-google-ads-for-lawyers" },
      { title: "Pay per lead for attorneys", text: "How pay per lead works and what to check first.", href: "/pay-per-lead-for-attorneys" },
      { title: "PI lead generation companies compared", text: "4 provider types, 8 criteria and honest trade-offs.", href: "/best-personal-injury-lead-generation-companies" },
      { title: "How much do MVA leads cost?", text: "Pricing models and our published MVA numbers.", href: "/blog/how-much-do-mva-leads-cost" },
      { title: "How much do personal injury leads cost?", text: "What PI leads cost and how to compare them.", href: "/blog/how-much-do-personal-injury-leads-cost" },
      { title: "How to choose a legal lead generation company", text: "8 criteria for comparing lead providers.", href: "/blog/how-to-choose-a-legal-lead-generation-company" },
      { title: "Can lawyers advertise on Facebook?", text: "What attorney advertising rules mean for Meta ads.", href: "/blog/can-lawyers-advertise-on-facebook" },
      { title: "Facebook ads for personal injury lawyers", text: "How PI firms use Facebook ads, step by step.", href: "/blog/facebook-ads-for-personal-injury-lawyers" },
      { title: "How to get workers comp leads", text: "Where workers comp inquiries come from.", href: "/blog/how-to-get-workers-comp-leads" },
      { title: "PI Facebook ads mastermind", text: "The Sniper Method training for PI campaigns.", href: "/private-mastermind/personal-injury-facebook-ads" },
    ],
  },
];

const GLANCE: [string, React.ReactNode][] = [
  ["Agency", "Scale With Ads, a Meta ads agency for law firms founded by Vaishali Kapoor"],
  ["Who it is for", "Personal injury and other law firms in the United States, plus agencies that advertise for attorneys"],
  ["Case types", "Personal injury, motor vehicle accidents (car, truck, motorcycle, rideshare), workers comp, mass tort, slip and fall"],
  ["Services", "Facebook and Instagram ads, Google Ads, landing pages and screening forms, intake follow-up by text and email, tracking to signed cases"],
  ["How pricing works", "Your firm pays Meta directly for ad spend from its own ad account, plus a management fee scoped on the strategy call. No public price list, and leads are never sold per lead or shared"],
  ["Time to launch", "Campaigns typically go live 14 to 21 days after the kickoff call"],
  ["Compliance", "Your firm approves every ad and landing page against its state bar's advertising rules. Ads never promise case outcomes"],
  ["How results are reported", "Leads, cost per lead and cost per signed case, from dated Meta Ads dashboards"],
];

const STEPS = [
  { title: "Case criteria", text: "We agree on the case types, states and qualifying rules with your firm." },
  { title: "Tracking", text: "Pixel, Conversions API and lead sources set up so each signed case can be traced to an ad." },
  { title: "Ads and forms", text: "Ads and a screening form for each case type, approved by your firm." },
  { title: "Verification and delivery", text: "Phone numbers verified and leads delivered to your intake team in real time." },
  { title: "Weekly optimization", text: "Budget moves toward the campaigns that sign, not just the ones that fill forms." },
  { title: "Scale", text: "More case types, states or Google Ads are added once cost per signed case is steady." },
];

const RESULTS = [
  { label: "Motor vehicle accident leads", result: "76 leads in 5 days at $17.13 per lead", spend: "$1,301.63 spent, 27 to 31 July 2026" },
  { label: "Motor vehicle accident leads", result: "203 leads in 21 days at $18.69 per lead", spend: "$3,793.86 spent, 1 to 21 July 2026" },
  { label: "Texas personal injury firm", result: "530 leads in 7 days at $26.93 per lead", spend: "$14,270 spent, 1 to 7 June 2026" },
];

const FAQS: Faq[] = [
  {
    q: "What does a Meta ads agency for law firms do?",
    a: "It runs Facebook and Instagram ads that bring in people who need a lawyer, screens them with questions about their case, and delivers them to the firm's intake team. A good one also tracks which leads sign, so the firm can judge spend on cost per signed case.",
  },
  {
    q: "Do you sell shared leads?",
    a: "No. Campaigns run in your firm's own ad account, so every lead goes only to your firm and is never resold.",
  },
  {
    q: "How much does it cost?",
    a: "You pay Meta directly for ad spend, plus a management fee scoped on the strategy call. There is no public price list because case types, states and budgets differ.",
  },
  {
    q: "Which case types do you work with?",
    a: "Personal injury, motor vehicle accidents, workers comp, mass tort and slip and fall, each as a separate campaign.",
  },
  {
    q: "How fast can campaigns start?",
    a: "Campaigns typically go live 14 to 21 days after the kickoff call, and leads start once the ads are approved and running.",
  },
  {
    q: "Are the ads compliant with attorney advertising rules?",
    a: "Your firm reviews and approves every ad and landing page against its state bar's rules before launch, and ads never promise case outcomes.",
  },
];

function SectionHead({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <div className="max-w-3xl">
      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-purple-700">{eyebrow}</p>
      <h2 className="mt-3 text-2xl sm:text-4xl font-black tracking-tight text-stone-950 font-hero leading-tight">{title}</h2>
      {intro && <p className="mt-3 text-[16px] text-stone-600 leading-relaxed">{intro}</p>}
    </div>
  );
}

export default function LawFirmsHubPage() {
  return (
    <main className="min-h-screen bg-[#FDFBF7] text-stone-900 font-sans selection:bg-purple-200 selection:text-purple-950">
      <JsonLd data={{ ...webPageJsonLd({ type: "CollectionPage", path: PATH, name: "Meta Ads Agency for Law Firms" }), dateModified: UPDATED }} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Scale With Ads pages for law firms",
          itemListElement: GROUPS.flatMap((g) => g.items).map((it, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: it.title,
            url: `${SITE_URL}${it.href}`,
          })),
        }}
      />
      <JsonLd data={faqJsonLd(FAQS)} />
      <JsonLd data={breadcrumbJsonLd([["Law Firms", PATH]])} />
      <FloatingNavbar />

      {/* Hero: answer first, facts at a glance */}
      <section className="relative pt-32 sm:pt-40 pb-14 sm:pb-20 px-4 md:px-8 bg-white border-b border-stone-200">
        <div className="max-w-6xl mx-auto">
          <Breadcrumbs items={[["Home", "/"], ["Law Firms"]]} className="mb-6" />
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 items-start">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-50 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-purple-800">
                <Scale className="h-3.5 w-3.5" /> For law firms
              </span>
              <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-stone-950 font-hero leading-[1.02]">
                Meta Ads Agency for Law Firms
              </h1>
              <h2 className="mt-8 text-lg font-bold text-stone-950">What does a Meta ads agency for law firms do?</h2>
              <p className="mt-2 text-[17px] text-stone-700 leading-relaxed">
                A Meta ads agency for law firms runs Facebook and Instagram campaigns that reach people who need a lawyer, screens each inquiry with questions about the case, and sends it to the firm&apos;s intake team in real time. It is judged on cost per signed case, not on clicks or cost per lead. Scale With Ads does this for personal injury and other US law firms, in the firm&apos;s own ad account.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="#get-plan" className="inline-flex items-center gap-2 rounded-full bg-stone-950 px-6 py-3 text-sm font-bold text-white hover:bg-purple-800 transition-colors">
                  Request a campaign plan <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/work" className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-6 py-3 text-sm font-bold text-stone-900 hover:border-stone-950 transition-colors">
                  See published results
                </Link>
              </div>
              <nav aria-label="On this page" className="mt-10 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-stone-600">
                {[["#at-a-glance", "At a glance"], ["#services", "Services"], ["#case-leads", "Case leads"], ["#markets", "Markets"], ["#international", "International"], ["#guides", "Guides and tools"], ["#results", "Results"], ["#faq", "FAQ"]].map(([h, l]) => (
                  <a key={h} href={h} className="hover:text-purple-700">{l}</a>
                ))}
              </nav>
            </div>

            <div id="at-a-glance" className="scroll-mt-28 rounded-2xl border border-stone-200 bg-[#FDFBF7] shadow-sm">
              <div className="flex items-center justify-between border-b border-stone-200 px-5 py-4">
                <p className="text-sm font-black text-stone-950">Scale With Ads at a glance</p>
                <p className="text-xs text-stone-500">Updated <time dateTime={UPDATED}>7 December 2026</time></p>
              </div>
              <dl className="divide-y divide-stone-200">
                {GLANCE.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[120px_1fr] gap-4 px-5 py-3.5 sm:grid-cols-[150px_1fr]">
                    <dt className="text-xs font-bold uppercase tracking-wide text-stone-500">{k}</dt>
                    <dd className="text-sm text-stone-800 leading-relaxed">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Cluster directory */}
      {GROUPS.map((g, gi) => (
        <section key={g.id} id={g.id} className={`scroll-mt-24 py-16 sm:py-20 px-4 md:px-8 ${gi % 2 ? "bg-white" : ""} border-b border-stone-200`}>
          <div className="max-w-6xl mx-auto">
            <div className="flex items-start gap-4">
              <span className="mt-1 hidden sm:flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-purple-200 bg-purple-50 text-purple-700">
                <g.icon className="h-5 w-5" />
              </span>
              <SectionHead eyebrow={g.eyebrow} title={g.title} intro={g.intro} />
            </div>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {g.items.map((it) => (
                <li key={it.href} className="overflow-hidden rounded-2xl border border-stone-200 bg-white transition-colors hover:border-purple-300">
                  <Link href={it.href} className="group flex h-full flex-col justify-between gap-3 p-5 sm:p-6 hover:bg-purple-50/60 transition-colors">
                    <span>
                      <span className="block font-bold text-stone-950 group-hover:text-purple-800">{it.title}</span>
                      <span className="mt-1.5 block text-sm text-stone-600 leading-relaxed">{it.text}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-purple-700">
                      Read <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      {/* Order of work */}
      <section className="py-16 sm:py-20 px-4 md:px-8 bg-white border-b border-stone-200">
        <div className="max-w-6xl mx-auto">
          <SectionHead eyebrow="How we work" title="The order we set things up" intro="The order matters more than the number of tactics. Tracking and screening come before any budget increase." />
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-stone-200 bg-[#FDFBF7] p-6">
                <span className="font-mono text-xs font-bold text-purple-700">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-2 font-bold text-stone-950">{s.title}</p>
                <p className="mt-1.5 text-sm text-stone-600 leading-relaxed">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Comparison */}
      <section className="py-16 sm:py-20 px-4 md:px-8 border-b border-stone-200">
        <div className="max-w-6xl mx-auto">
          <SectionHead
            eyebrow="Compare"
            title="Lead vendor or Meta ads agency?"
            intro="Both bring in case inquiries. What differs is who owns the source, who else gets the lead and what you pay for."
          />
          <div className="mt-10 overflow-x-auto rounded-2xl border border-stone-200 bg-white">
            <table className="w-full min-w-[640px] text-left text-sm">
              <caption className="sr-only">Lead vendor compared with a Meta ads agency for law firms</caption>
              <thead className="bg-stone-50 text-xs uppercase tracking-wide text-stone-500">
                <tr>
                  <th scope="col" className="px-5 py-3.5 font-bold"></th>
                  <th scope="col" className="px-5 py-3.5 font-bold">Lead vendor</th>
                  <th scope="col" className="px-5 py-3.5 font-bold text-purple-800">Meta ads agency (our model)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 text-stone-700">
                {[
                  ["Who owns the ads and data", "The vendor", "Your firm"],
                  ["Shared with other firms", "Often, depending on the vendor", "Never"],
                  ["How you pay", "Per lead, per call or per signed case", "Ad spend to Meta plus a management fee"],
                  ["Screening questions", "Set by the vendor", "Agreed with your firm for each case type"],
                  ["Judged on", "Price per lead", "Cost per signed case"],
                ].map(([k, a, b]) => (
                  <tr key={k}>
                    <th scope="row" className="px-5 py-3.5 font-bold text-stone-950">{k}</th>
                    <td className="px-5 py-3.5">{a}</td>
                    <td className="px-5 py-3.5 font-semibold text-stone-900">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-5 text-sm text-stone-600">
            Put your own numbers into the <Link href="/cost-per-signed-case-calculator" className={A}>cost per signed case calculator</Link>, or read <Link href="/pay-per-lead-for-attorneys" className={A}>pay per lead for attorneys</Link> before signing with a vendor.
          </p>
        </div>
      </section>

      {/* Published results */}
      <section id="results" className="scroll-mt-24 py-16 sm:py-20 px-4 md:px-8 bg-white border-b border-stone-200">
        <div className="max-w-6xl mx-auto">
          <SectionHead
            eyebrow="Published results"
            title="Results from law firm ad accounts"
            intro="Every figure is from a dated Meta Ads dashboard. Results depend on market, case type and budget, so treat them as examples, not a promise. Past results do not guarantee future results."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {RESULTS.map((r) => (
              <div key={r.result} className="rounded-2xl border border-stone-200 bg-[#FDFBF7] p-6">
                <p className="text-xs font-bold uppercase tracking-wide text-stone-500">{r.label}</p>
                <p className="mt-3 text-xl font-black text-stone-950 font-hero leading-snug">{r.result}</p>
                <p className="mt-2 text-sm text-stone-600">{r.spend}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-stone-600">
            See the dashboards on the <Link href="/work" className={A}>results page</Link>. We do not publish results yet for workers comp, mass tort, truck accident only, slip and fall or Google Ads.
          </p>
        </div>
      </section>

      {/* Compliance note */}
      <section className="py-14 px-4 md:px-8 border-b border-stone-200">
        <div className="max-w-6xl mx-auto flex flex-col gap-4 rounded-2xl border border-stone-200 bg-white p-6 sm:flex-row sm:items-start sm:p-8">
          <ShieldCheck className="h-7 w-7 shrink-0 text-purple-700" />
          <div>
            <p className="font-bold text-stone-950">Attorney advertising rules</p>
            <p className="mt-1.5 text-sm text-stone-600 leading-relaxed">
              {LEGAL_FORM_NOTE} Rules on testimonials, disclaimers, filing requirements and solicitation differ from state to state, so your firm reviews and approves every ad and landing page before launch. Read <Link href="/blog/can-lawyers-advertise-on-facebook" className={A}>can lawyers advertise on Facebook?</Link> for more.
            </p>
          </div>
        </div>
      </section>

      <div id="faq" className="scroll-mt-24">
        <FaqSection faqs={FAQS} eyebrow="Law firms FAQ" title={<>Questions from <span className="font-serif italic animate-purple-gradient">law firms</span></>} />
      </div>

      {/* Lead form */}
      <section id="get-plan" className="scroll-mt-24 py-16 sm:py-24 px-4 md:px-8 bg-stone-950 text-white">
        <div className="max-w-6xl mx-auto grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-purple-300">Next step</p>
            <h2 className="mt-3 text-3xl sm:text-5xl font-black tracking-tight font-hero leading-[1.05]">Get a campaign plan for your firm</h2>
            <ul className="mt-7 space-y-3">
              {["A plan for your case types and states", "The screening questions we would use for your firm", "No obligation, no long-term lock-in"].map((t) => (
                <li key={t} className="flex gap-3 text-[16px] text-stone-200"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-purple-300" />{t}</li>
              ))}
            </ul>
          </div>
          <LeadForm industry="Law firm (hub page)" title="Request your campaign plan" companyLabel="Law firm" submitLabel="Send my request"
            subtitle={`Tell us about your firm. We reply within one business day with a plan for your market. ${LEGAL_FORM_NOTE}`} />
        </div>
      </section>

      <EditorialFooter />
    </main>
  );
}

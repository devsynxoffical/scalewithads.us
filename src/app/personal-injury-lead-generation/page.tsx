import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Bell,
  Bike,
  Building2,
  Car,
  CheckCircle2,
  Crosshair,
  Filter,
  Megaphone,
  MessageSquare,
  Play,
  Scale,
  Sparkles,
  Truck,
  Users,
  XCircle,
} from "lucide-react";
import { FloatingNavbar } from "@/components/redesign/FloatingNavbar";
import { TrustBarSection } from "@/components/redesign/TrustBarSection";
import { ResultsSection } from "@/components/redesign/ResultsSection";
import { ClientTestimonialsSection } from "@/components/redesign/ClientTestimonialsSection";
import { FaqSection } from "@/components/redesign/FaqSection";
import { LusionEndSection } from "@/components/redesign/LusionEndSection";
import { EditorialFooter } from "@/components/redesign/EditorialFooter";
import { JsonLd } from "@/components/seo/JsonLd";
import { LegalFormBand } from "@/components/leads/LegalFormBand";
import { LegalProofSection } from "@/components/leads/LegalProofSection";
import { LEGAL_FORM_NOTE } from "@/components/leads/LegalLeadPage";
import { AnswerBlock, ChecklistBlock, GuideBlock, KeyFactsBlock, LEGAL_PRICING, PricingBlock, SHARED_FACTS } from "@/components/leads/LegalBlocks";
import { Breadcrumbs, RelatedResources, type RelatedItem } from "@/components/seo/RelatedResources";
import type { Faq } from "@/lib/faqs";
import { SITE_URL, breadcrumbJsonLd, faqJsonLd, pageMeta } from "@/lib/seo";

const PATH = "/personal-injury-lead-generation";

export const metadata: Metadata = pageMeta({
  title: "Personal Injury Leads and Lead Generation for Lawyers",
  description:
    "Exclusive personal injury leads for attorneys, screened before intake. One campaign per case type, real results and a lead system your firm owns.",
  path: PATH,
});

const caseTypes = [
  { icon: Car, label: "Car accidents", desc: "Campaigns built around everyday drivers and commuters." },
  { icon: Bike, label: "Motorcycle accidents", desc: "Audiences shaped by riding communities and interests." },
  { icon: Truck, label: "18-wheeler & truck", desc: "Separate creative and pages for commercial vehicle cases." },
  { icon: Users, label: "Rideshare accidents", desc: "Messaging for passengers and drivers of rideshare trips." },
  { icon: Scale, label: "Other PI cases", desc: "Additional case types mapped to your firm's practice areas." },
];

const steps = [
  {
    icon: Crosshair,
    title: "Sniper Method audience research",
    desc: "We map hidden Facebook audiences around each case type instead of bidding on the same legal and insurance interests every other firm targets.",
  },
  {
    icon: Megaphone,
    title: "Ads and landing pages",
    desc: "Video and image ads plus case-specific landing pages that speak to one accident type at a time, reviewed with your firm before anything goes live.",
  },
  {
    icon: Filter,
    title: "Built-in qualification",
    desc: "Short qualifying questions, such as when the accident happened, whether there were injuries and whether the person already has a lawyer, filter out inquiries your intake team can't use.",
  },
  {
    icon: MessageSquare,
    title: "Instant follow-up",
    desc: "New inquiries get an immediate SMS and email response and land in your CRM, so speed-to-lead doesn't depend on someone watching the inbox.",
  },
  {
    icon: BadgeCheck,
    title: "Optimize on signed cases",
    desc: "We feed qualified and signed-case outcomes back into the campaigns, so budget moves toward the audiences and ads that produce real cases.",
  },
];

const faqs: Faq[] = [
  {
    q: "How do I get personal injury leads?",
    a: "The main sources are referrals, SEO, Google Ads, TV and radio, lead vendors and social media ads. Facebook and Instagram campaigns in your own ad account are one of the fastest ways to get exclusive leads at a controllable cost.",
  },
  {
    q: "What are exclusive personal injury leads?",
    a: "They are leads generated only for your firm and never resold. Because no other firm is calling, contact and sign rates are higher than with shared leads.",
  },
  {
    q: "How are personal injury leads screened?",
    a: "Each lead answers questions about accident date, injury type, medical treatment, fault and whether they already have an attorney. Numbers can be verified with a one-time code.",
  },
  {
    q: "How much do personal injury leads cost?",
    a: "Prices vary by state, case type and exclusivity. Shared leads cost less per lead but convert worse. Track cost per signed case to compare sources fairly.",
  },
  {
    q: "Do you offer live call personal injury leads?",
    a: "No. We do not sell pay per call leads. Our campaigns produce screened form leads in your own ad account, each person gets an automatic text within seconds, and your intake team is alerted to call within minutes, with the screening answers in front of them.",
  },
  {
    q: "Can I buy personal injury leads from you?",
    a: "No. We do not sell leads. We build and run personal injury campaigns in your firm's own Meta ad account, so every lead is exclusive to your firm, never resold, and the ads and data stay with you if you stop.",
  },
  {
    q: "Can personal injury leads be guaranteed?",
    a: "No one can honestly guarantee signed cases, because outcomes depend on the facts, your intake speed and your state's rules. Some vendors guarantee a number of leads or replace invalid ones. We do not guarantee results; we show dated dashboards from past campaigns and report cost per lead and cost per signed case.",
  },
  {
    q: "What makes a good personal injury lead generation company?",
    a: "Exclusive leads, transparent reporting, campaigns in your own ad account, real screening, compliance with bar rules and published results.",
  },
];

/** Hero illustration: how one inquiry moves through the system (no real data). */
function InquiryFlow() {
  const rows = [
    { icon: Megaphone, title: "Facebook / Instagram ad", sub: "Car accident campaign" },
    { icon: Filter, title: "3 qualifying questions", sub: "Accident date · injuries · represented?" },
    { icon: Bell, title: "Instant SMS + email reply", sub: "Sent the moment they submit" },
    { icon: Building2, title: "Lands in your CRM", sub: "Tagged by case type, ready for intake" },
  ];
  return (
    <div className="relative">
      <div className="pointer-events-none absolute -inset-6 bg-gradient-to-br from-purple-500/25 via-fuchsia-400/15 to-amber-300/10 rounded-[40px] blur-2xl" />
      <div className="relative rounded-[28px] border-2 border-stone-950 bg-white p-5 sm:p-6 shadow-2xl rotate-1">
        <div className="flex items-center justify-between pb-4 border-b border-stone-100">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
          </div>
          <span className="font-mono text-[10px] font-black uppercase tracking-widest text-stone-400">How an inquiry flows</span>
        </div>
        <ol className="mt-4 space-y-3">
          {rows.map(({ icon: Icon, title, sub }, i) => (
            <li key={title} className="relative flex items-center gap-3 rounded-2xl border border-stone-200 bg-[#FDFBF7] p-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-100 border border-purple-200 text-purple-700">
                <Icon className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-black text-stone-950">{title}</p>
                <p className="text-xs font-medium text-stone-500 truncate">{sub}</p>
              </div>
              <span className="ml-auto font-mono text-[10px] font-black text-purple-600">0{i + 1}</span>
            </li>
          ))}
        </ol>
        <div className="mt-4 flex items-center justify-between rounded-2xl bg-stone-950 px-4 py-3 text-white">
          <span className="flex items-center gap-2 text-sm font-black"><CheckCircle2 className="w-5 h-5 text-emerald-400" /> Qualified inquiry</span>
          <span className="rounded-full bg-emerald-400/15 border border-emerald-400/40 px-2.5 py-0.5 font-mono text-[10px] font-black uppercase tracking-wider text-emerald-300">Exclusive to you</span>
        </div>
      </div>
    </div>
  );
}

const RELATED: RelatedItem[] = [
  {
    kind: "Service",
    title: "Exclusive MVA leads",
    text: "Car, truck and motorcycle accident leads only your firm gets, with a cost-per-case calculator.",
    href: "/exclusive-mva-leads",
  },
  {
    kind: "Guide",
    title: "How to find hidden Facebook interests",
    text: "The targeting workflow behind our accident campaigns, written up step by step.",
    href: "/blog/find-hidden-facebook-interests",
  },
  {
    kind: "Service",
    title: "How much do MVA leads cost?",
    text: "Pricing models, our published cost per lead and how to work out cost per signed case.",
    href: "/blog/how-much-do-mva-leads-cost",
  },
];

export default function PersonalInjuryLeadGenerationPage() {
  return (
    <main className="min-h-screen bg-[#FDFBF7] text-stone-900 font-sans selection:bg-purple-200 selection:text-purple-950">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Personal Injury Lead Generation",
          serviceType: "Facebook and Instagram advertising for personal injury law firms",
          provider: { "@id": `${SITE_URL}/#organization` },
          areaServed: { "@type": "Country", name: "United States" },
          audience: { "@type": "BusinessAudience", name: "Personal injury law firms and agencies that advertise for attorneys" },
          url: `${SITE_URL}${PATH}`,
          description:
            "Exclusive personal injury and motor vehicle accident (MVA) case inquiries from Meta Ads campaigns run in the firm's own ad account, with qualification, instant follow-up and CRM routing.",
        }}
      />
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={breadcrumbJsonLd([["Services", "/services"], ["Personal Injury Lead Generation", PATH]])} />
      <FloatingNavbar />

      {/* 1. Hero */}
      <section className="relative overflow-hidden pt-32 sm:pt-40 pb-16 sm:pb-24 px-4 md:px-8 bg-white">
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[600px] bg-gradient-to-tr from-purple-200/45 via-purple-100/20 to-amber-100/15 rounded-full blur-3xl" />
        <div className="relative max-w-6xl mx-auto grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center">
          <div className="text-center lg:text-left">
            <Breadcrumbs items={[["Home", "/"], ["Services", "/services"], ["Personal Injury Lead Generation"]]} className="mb-5 flex justify-center lg:justify-start" />
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100 border border-purple-200 text-purple-900 font-extrabold text-[11px] tracking-widest uppercase shadow-sm">
              <Scale className="w-3.5 h-3.5 text-purple-700" /> For personal injury law firms
            </span>
            <h1 className="mt-5 text-3xl sm:text-5xl lg:text-[56px] font-black text-stone-950 tracking-tight uppercase font-hero leading-[1.05]">
              Personal Injury Lead Generation With{" "}
              <span className="animate-purple-gradient font-hero tracking-tight">Facebook and Instagram</span>
            </h1>
            <p className="mt-6 text-[16px] sm:text-lg font-medium text-stone-700 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              We build and run Meta Ads campaigns that bring your firm <strong className="text-stone-950">exclusive MVA and personal injury case inquiries</strong>, generated in your own ad account, qualified and followed up before they reach your intake team.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-stone-950 hover:bg-purple-700 text-white font-black text-sm sm:text-[16px] uppercase tracking-wider transition-all duration-300 shadow-[0_15px_40px_rgba(147,51,234,0.35)] hover:scale-105 border-2 border-purple-500/40"
              >
                Book a free strategy call <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/private-mastermind"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full border-2 border-stone-950 bg-white hover:bg-purple-50 text-stone-950 font-black text-xs sm:text-sm uppercase tracking-wider transition-colors"
              >
                <Play className="w-4 h-4" /> Watch the mastermind
              </Link>
            </div>
            <ul className="mt-8 grid sm:grid-cols-3 gap-3 text-left max-w-2xl mx-auto lg:mx-0">
              {["Exclusive to your firm", "You own every asset", "Live in 14 to 21 days"].map((t) => (
                <li key={t} className="flex items-center gap-2 rounded-xl border border-stone-200 bg-white/80 px-3 py-2.5 text-sm font-bold text-stone-800">
                  <CheckCircle2 className="w-4 h-4 text-purple-700 shrink-0" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <InquiryFlow />
        </div>
      </section>

      {/* 2. Trust bar */}
      <TrustBarSection />

      <AnswerBlock
        question="What are personal injury leads?"
        answer="Personal injury leads are people recently hurt in an accident who want to speak to a personal injury lawyer. The best ones are exclusive to your firm, screened for injury, treatment, fault and representation, and called within minutes. Our published campaigns include 530 leads in 7 days for a Texas personal injury firm."
      />
      <KeyFactsBlock
        facts={[
          ["Who it is for", "Personal injury law firms and agencies that advertise for attorneys."],
          ["Published result", "530 leads in 7 days at $26.93 per lead for a Texas personal injury firm (June 2026)."],
          ...SHARED_FACTS,
        ]}
      />

      <LegalProofSection subtitle="530 leads in 7 days for a Texas PI firm, 76 MVA leads in 5 days and 203 MVA leads in 21 days, all from campaigns in the firm's own ad account. Click a result to see the Meta Ads dashboard it came from." />

      {/* 3. Case types */}
      <section className="py-20 sm:py-24 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-mono font-black uppercase tracking-widest text-purple-700 bg-purple-100 border border-purple-200 px-4 py-2 rounded-full inline-flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" /> Case types
            </span>
            <h2 className="mt-4 text-3xl sm:text-5xl font-black text-stone-950 font-hero tracking-tight uppercase leading-tight">
              One Campaign Per <span className="animate-purple-gradient font-hero">Case Type</span>
            </h2>
            <p className="mt-4 text-stone-600 text-[16px] sm:text-lg font-medium">
              Car accidents, truck accidents, slip and fall and workplace injuries each need a different ad and different screening questions. We run a separate campaign for each case type, so your intake team always knows exactly what kind of case is coming in. Also see{" "}
              <Link href="/car-accident-leads" className="font-bold text-purple-700 underline underline-offset-4">car accident leads</Link>,{" "}
              <Link href="/workers-comp-leads" className="font-bold text-purple-700 underline underline-offset-4">workers comp leads</Link> and{" "}
              <Link href="/mass-tort-leads" className="font-bold text-purple-700 underline underline-offset-4">mass tort leads</Link>.
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
            {caseTypes.map(({ icon: Icon, label, desc }, i) => (
              <div
                key={label}
                className={`group rounded-3xl border-2 border-stone-950 bg-white p-5 sm:p-6 shadow-md hover:-translate-y-1.5 hover:border-purple-600 hover:shadow-[0_20px_45px_rgba(147,51,234,0.18)] transition-all duration-300 ${i === caseTypes.length - 1 ? "col-span-2 lg:col-span-1" : ""}`}
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-100 border border-purple-200 text-purple-700 group-hover:bg-purple-700 group-hover:text-white transition-colors">
                  <Icon className="w-6 h-6" />
                </span>
                <h3 className="mt-4 sm:mt-5 text-base sm:text-lg font-black text-stone-950 tracking-tight leading-snug">{label}</h3>
                <p className="mt-2 text-sm font-medium text-stone-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ChecklistBlock
        title={["Personal injury lead", "qualification checklist"]}
        intro="Each lead answers these questions on the form, so your intake team knows the case type, timing and status before the first call."
        items={[
          "Case type: car, truck, motorcycle, slip and fall, workplace or other injury",
          "When and where the incident happened",
          "What injuries the person has",
          "Whether they have seen a doctor or received treatment",
          "Who was at fault, in their own words",
          "Whether they already have a lawyer",
          "A verified phone number and the best time to call",
        ]}
      />

      <GuideBlock
        g={{
          eyebrow: "Car accident and MVA leads",
          title: ["Car accident and", "MVA leads"],
          paras: [
            "Motor vehicle accident (MVA) cases run as their own campaign, separate from slip and fall or workplace injuries. The ad speaks to people hurt in a crash, and the form asks when the accident happened, what injuries they have, whether they have seen a doctor and whether they already have a lawyer.",
            "Our published MVA results come from campaigns in each firm's own ad account: 76 MVA leads in 5 days and 203 MVA leads in 21 days. Past results do not guarantee future results.",
            <>For the full detail, see <Link href="/car-accident-leads" className="font-bold text-purple-700 underline underline-offset-4">car accident leads</Link>, <Link href="/exclusive-mva-leads" className="font-bold text-purple-700 underline underline-offset-4">exclusive MVA leads</Link> and <Link href="/blog/how-much-do-mva-leads-cost" className="font-bold text-purple-700 underline underline-offset-4">how much MVA leads cost</Link>.</>,
          ],
          list: [
            "A separate campaign for car, truck and motorcycle accidents",
            "Questions on accident date, injuries, treatment and representation",
            "Phone verified before intake",
            "Reported from lead to signed case",
          ],
        }}
      />

      <PricingBlock items={LEGAL_PRICING} showCostTable />

      {/* 4. Exclusive vs shared */}
      <section className="py-20 sm:py-24 px-4 md:px-8 bg-white border-y border-stone-200">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-5xl font-black text-stone-950 font-hero tracking-tight uppercase leading-tight">
              Exclusive Leads vs. <span className="animate-purple-gradient font-hero">Buying Shared MVA Leads</span>
            </h2>
            <p className="mt-4 text-stone-600 text-[16px] sm:text-lg font-medium">
              Shared personal injury leads are sold to several firms at once, so the fastest caller wins. Exclusive leads come from your own campaigns, are sent only to you and give your team time to build trust with the client. For accident cases, see{" "}
              <Link href="/exclusive-mva-leads" className="font-bold text-purple-700 underline underline-offset-4">exclusive MVA leads</Link> and <Link href="/blog/how-much-do-mva-leads-cost" className="font-bold text-purple-700 underline underline-offset-4">how much MVA leads cost</Link>, or how we run <Link href="/facebook-ads-for-lawyers" className="font-bold text-purple-700 underline underline-offset-4">Facebook ads for lawyers</Link>.
            </p>
          </div>
          <div className="relative grid md:grid-cols-2 gap-6 md:gap-10">
            <span className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 h-14 w-14 items-center justify-center rounded-full border-2 border-stone-950 bg-[#FDFBF7] font-hero text-lg font-black text-stone-950 shadow-lg">
              VS
            </span>
            <div className="rounded-3xl border-2 border-stone-300 bg-stone-50 p-7 sm:p-8">
              <p className="text-sm font-black uppercase tracking-wider text-stone-500">Typical bought leads</p>
              <ul className="mt-5 space-y-4 text-stone-600 font-medium">
                {[
                  "Often shared with several firms competing for the same caller",
                  "No control over the ads, targeting or what was promised",
                  "Little visibility into where a lead came from",
                  "The data and the source stay with the vendor",
                ].map((t) => (
                  <li key={t} className="flex gap-3"><XCircle className="w-5 h-5 text-stone-400 shrink-0 mt-0.5" />{t}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border-2 border-stone-950 bg-white p-7 sm:p-8 shadow-[0_20px_50px_rgba(147,51,234,0.18)]">
              <p className="text-sm font-black uppercase tracking-wider text-purple-700">Our campaigns for your firm</p>
              <ul className="mt-5 space-y-4 text-stone-800 font-semibold">
                {[
                  "Exclusive inquiries generated only for your firm",
                  "You approve the ads, landing pages and messaging",
                  "Every inquiry tracked from ad to signed case",
                  "You own the ad account, creatives, CRM and data",
                ].map((t) => (
                  <li key={t} className="flex gap-3"><CheckCircle2 className="w-5 h-5 text-purple-700 shrink-0 mt-0.5" />{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. How it works (dark band) */}
      <section className="relative overflow-hidden bg-stone-950 text-white py-24 sm:py-28 px-4 md:px-8">
        <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full bg-purple-700/25 blur-3xl" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
            WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          }}
        />
        <div className="relative max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-mono font-black uppercase tracking-widest text-purple-200 bg-purple-500/15 border border-purple-400/30 px-4 py-2 rounded-full inline-flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-purple-300" /> How it works
            </span>
            <h2 className="mt-5 text-3xl sm:text-5xl font-black font-hero tracking-tight uppercase leading-tight">
              From Facebook Ad to{" "}
              <span className="bg-gradient-to-r from-purple-300 via-fuchsia-300 to-purple-400 bg-clip-text text-transparent">Signed Case</span>
            </h2>
            <p className="mt-5 text-[16px] sm:text-lg text-stone-300 leading-relaxed">
              The ad reaches people who recently had an accident or injury. A short form screens accident date, injuries, treatment and representation. Your intake team gets the lead instantly, with a text sent to the claimant within minutes.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {steps.map(({ icon: Icon, title, desc }, i) => (
              <div
                key={title}
                className={`group relative overflow-hidden rounded-3xl p-7 border transition-all duration-300 hover:-translate-y-1.5 ${
                  i === 0
                    ? "bg-gradient-to-br from-purple-600 to-purple-900 border-purple-400/50 shadow-[0_20px_60px_rgba(147,51,234,0.35)]"
                    : "bg-white/[0.04] border-white/10 hover:border-purple-400/60 hover:bg-white/[0.07]"
                }`}
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-2 -top-6 font-hero text-[110px] font-black leading-none text-transparent select-none"
                  style={{ WebkitTextStroke: i === 0 ? "1.5px rgba(255,255,255,0.22)" : "1.5px rgba(192,132,252,0.18)" }}
                >
                  0{i + 1}
                </span>
                <span className={`relative flex h-12 w-12 items-center justify-center rounded-2xl ${i === 0 ? "bg-white text-purple-700" : "bg-purple-500/15 border border-purple-400/30 text-purple-300"}`}>
                  <Icon className="w-5 h-5" />
                </span>
                <p className={`relative mt-5 font-mono text-[11px] font-black uppercase tracking-widest ${i === 0 ? "text-purple-100" : "text-purple-300"}`}>Step 0{i + 1}</p>
                <h3 className="relative mt-2 text-xl font-black tracking-tight">{title}</h3>
                <p className={`relative mt-2 text-sm font-medium leading-relaxed ${i === 0 ? "text-purple-50" : "text-stone-300"}`}>{desc}</p>
              </div>
            ))}
            <div className="rounded-3xl border-2 border-dashed border-purple-400/40 bg-purple-500/10 p-7 flex flex-col justify-center">
              <p className="font-mono text-[11px] font-black uppercase tracking-widest text-purple-300">Go deeper</p>
              <p className="mt-2 text-lg font-black leading-snug">How we find audiences other firms miss</p>
              <Link
                href="/blog/find-hidden-facebook-interests"
                className="mt-5 inline-flex items-center gap-2 self-start rounded-full bg-white text-stone-950 hover:bg-purple-100 px-5 py-2.5 text-xs font-black uppercase tracking-wider transition-colors"
              >
                Read the guide <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <p className="mt-12 text-center text-sm text-stone-400 font-medium max-w-3xl mx-auto">
            {LEGAL_FORM_NOTE}
          </p>
        </div>
      </section>

      {/* 6. Who it's for */}
      <section className="py-20 sm:py-24 px-4 md:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-center text-3xl sm:text-5xl font-black text-stone-950 font-hero tracking-tight uppercase leading-tight">
            Who It&apos;s <span className="animate-purple-gradient font-hero">For</span>
          </h2>
          <div className="mt-12 grid md:grid-cols-2 gap-6">
            <div className="rounded-3xl border-2 border-stone-950 bg-white p-8 shadow-lg">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-stone-950 text-white"><Scale className="w-6 h-6" /></span>
              <h3 className="mt-5 text-2xl font-black text-stone-950 tracking-tight">Personal injury law firms</h3>
              <p className="mt-3 text-stone-600 font-medium leading-relaxed">
                Personal injury firms and MVA practices that have an intake team ready to call leads quickly and want a steady flow of cases they control.
              </p>
              <Link href="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-black uppercase tracking-wider text-purple-700 hover:text-stone-950">
                Book a strategy call <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="rounded-3xl border-2 border-stone-950 bg-white p-8 shadow-lg">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-700 text-white"><Users className="w-6 h-6" /></span>
              <h3 className="mt-5 text-2xl font-black text-stone-950 tracking-tight">Agencies advertising for attorneys</h3>
              <p className="mt-3 text-stone-600 font-medium leading-relaxed">
                Pay-per-lead agencies with an intake team ready to call leads quickly that want a steady flow of cases they control. Learn the process in the mastermind, or partner with our team.
              </p>
              <Link href="/private-mastermind" className="mt-6 inline-flex items-center gap-2 text-sm font-black uppercase tracking-wider text-purple-700 hover:text-stone-950">
                See the private mastermind <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Proof */}
      <ResultsSection
        eyebrow="OUR RESULTS"
        title={
          <>
            Real Campaigns. <br />
            <span className="font-serif italic lowercase animate-purple-gradient">real, verified results.</span>
          </>
        }
        subtitle="Live dashboards and revenue screenshots from client campaigns across industries."
        hideFeaturedProof
      />
      <GuideBlock
        g={{
          eyebrow: "Lead quality",
          title: ["What makes a good", "personal injury lead"],
          paras: [
            "Personal injury leads for attorneys are not equal. Two leads at the same price can be worth nothing or a signed case, depending on what was asked before the form was sent and how fast your team called.",
            "A good PI lead has a recent incident date, an injury and some treatment, a clear story about fault, no current lawyer, and a phone number that works. It reaches your intake team within seconds and only your firm gets it.",
            <>Where the lead comes from matters too. Shared leads are sold to several firms, exclusive vendor leads go to one firm but the vendor owns the ads, and your own campaigns give you the leads, the ads and the data. We compare these models in <Link href="/best-personal-injury-lead-generation-companies" className="font-bold text-purple-700 underline underline-offset-4">personal injury lead generation companies</Link>, and price them in <Link href="/blog/how-much-do-personal-injury-leads-cost" className="font-bold text-purple-700 underline underline-offset-4">how much personal injury leads cost</Link>.</>,
          ],
          list: [
            "Incident date inside your state's limits",
            "Injury and treatment, not only property damage",
            "Fault story that fits your intake criteria",
            "No lawyer already hired",
            "Verified phone number, delivered in real time",
            "Exclusive to your firm, never resold",
          ],
        }}
      />

      <ClientTestimonialsSection />

      <GuideBlock
        g={{
          eyebrow: "Pay per lead or own it",
          title: ["Pay per lead vs", "your own PI campaigns"],
          paras: [
            "Most firms first meet personal injury leads through a pay per lead offer: a vendor runs the advertising and charges for each lead. It is simple and quick. The limits show up later. Leads may be shared, the vendor decides who to target and what the ad promises, and when you stop paying, the flow stops and nothing is left behind.",
            "Running your own campaigns turns the same budget into an asset. The ads sit in your firm's ad account, every PI lead goes only to you, and each month of data makes the next month's targeting better. You also see exactly which ad and audience produced each signed case.",
            <>Neither model is right for every firm. If your intake team cannot call leads within minutes, exclusive leads from your own campaign will not fix that. See <Link href="/legal-intake" className="font-bold text-purple-700 underline underline-offset-4">legal intake</Link> for the follow-up side, and <Link href="/blog/how-much-do-personal-injury-leads-cost" className="font-bold text-purple-700 underline underline-offset-4">how much personal injury leads cost</Link> for pricing models and our published numbers.</>,
            <>For the wider strategy, read <Link href="/personal-injury-marketing" className="font-bold text-purple-700 underline underline-offset-4">personal injury marketing</Link>, or compare provider types in <Link href="/best-personal-injury-lead-generation-companies" className="font-bold text-purple-700 underline underline-offset-4">personal injury lead generation companies</Link>.</>,
          ],
          list: [
            "Pay per lead: fast, no setup, vendor owns the source",
            "Own campaigns: 14 to 21 days to launch, you own everything",
            "Either way: judge on cost per signed case",
            "Either way: speed to lead decides who signs the client",
          ],
        }}
      />

      {/* 8. FAQ (accordion, same as the home page) */}
      <FaqSection
        faqs={faqs}
        eyebrow="PI lead generation FAQ"
        title={
          <>
            Questions From <span className="font-serif italic lowercase animate-purple-gradient">law firms.</span>
          </>
        }
      />

      <LegalFormBand industry="Personal injury lead generation" title="Get a PI lead plan for your firm" />

      <RelatedResources items={RELATED} />

      <LusionEndSection />
      <EditorialFooter />
    </main>
  );
}

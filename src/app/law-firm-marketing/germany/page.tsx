import type { Metadata } from "next";
import Link from "next/link";
import { CityPage, type CityPageConfig } from "@/components/leads/CityPage";
import { pageMeta } from "@/lib/seo";
import { INTL_PRICING, INTL_PROOF_TITLE, INTL_SIBLINGS } from "@/lib/intl";

const PATH = "/law-firm-marketing/germany";
const A = "font-bold text-purple-700 underline underline-offset-4";
const BRAO = "https://www.gesetze-im-internet.de/englisch_brao/englisch_brao.html";
const BORA = "https://www.brak.de/fileadmin/02_fuer_anwaelte/berufsrecht/033-BORA-Stand-01-12-2025-engl.pdf";
const RVG4A = "https://www.gesetze-im-internet.de/rvg/__4a.html";
const BRAK_STATS = "https://www.brak.de/presseerklaerungen/2026/mitglieder-und-fachanwaltsstatistik-zum-01012026/";
const DESTATIS = "https://www.destatis.de/EN/Themes/Society-Environment/Traffic-Accidents/Tables/accidents-casualties.html";

export const metadata: Metadata = pageMeta({
  title: "Law Firm Marketing in Germany: Meta Ads Within BRAO and BORA Rules",
  description:
    "Law firm marketing in Germany: objective Facebook and Instagram ads in your own ad account, planned around §43b BRAO, §6 and §7 BORA and the referral fee ban.",
  path: PATH,
});

const config: CityPageConfig = {
  path: PATH,
  place: "Germany",
  placeType: "Country",
  crumbs: [["Law Firm Marketing", "/law-firm-marketing"], ["Germany", PATH]],
  h1: ["", "Law Firm Marketing", "in Germany"],
  intro: (
    <>
      German lawyers may advertise, but only with objective information about their practice, and paying for referred cases is banned. We run Facebook and Instagram campaigns for German firms in <strong className="text-stone-950">your own ad account</strong>, for a flat management fee, never per lead or per mandate.
    </>
  ),
  answerQuestion: "Can German law firms advertise on Facebook and Instagram?",
  answer:
    "Yes, within limits. §43b of the Federal Lawyers' Act (BRAO) allows advertising that provides objective information about the form and content of the lawyer's professional activity, and §6 of the Rules of Professional Practice (BORA) bans unobjective, unfair or misleading publicity. §49b(3) BRAO bans paying any part of the fees or other benefits for the referral of cases, so we work for a flat management fee with ads in your firm's own account.",
  rules: {
    source: "Federal Lawyers' Act (BRAO), English translation, Federal Ministry of Justice",
    url: BRAO,
    intro:
      "Advertising by German lawyers is shaped by the BRAO, the BORA issued by the Federal Bar (BRAK) and the Lawyers' Remuneration Act (RVG). These are the points every German campaign we plan is built around. This is a summary in English, not legal advice; your firm remains responsible for compliance.",
    points: [
      { rule: "§43b BRAO: advertising", text: "A lawyer may advertise only if the advertising provides objective information about the form and content of the professional activity and is not aimed at a client retaining the lawyer in a specific case.", url: BRAO },
      { rule: "§6 BORA: publicity", text: "Publicity must not be unobjective, unfair or misleading. Clients or mandates may be named only with their explicit consent, and a lawyer may not have third parties run publicity the lawyer could not run.", url: BORA },
      { rule: "§7 BORA and §43c BRAO: specialist titles", text: "The Fachanwalt title is granted by the bar for at most three fields of law. Other practice areas may be named only with provable special knowledge, and never in a way that could be confused with a Fachanwalt title.", url: BORA },
      { rule: "§49b(3) BRAO: no payment for referrals", text: "Paying or accepting part of the fees or other benefits in return for the referral of cases is not permissible, whether to a lawyer or any third party.", url: BRAO },
      { rule: "§49b(2) BRAO and §4a RVG: success fees", text: "Fees that depend on the outcome of the case are not permissible, except in narrow cases under §4a RVG, such as money claims of at most 2,000 euros or where the client would otherwise be kept from pursuing their rights.", url: RVG4A },
      { rule: "§49b(1) BRAO: statutory minimum fees", text: "Agreeing or charging fees lower than those in the RVG is not permissible unless the RVG allows it, so ads cannot promise fees below the statutory level.", url: BRAO },
    ],
    note: "§43b BRAO and §6(1) BORA read differently on publicity for an individual mandate, so we keep campaigns to objective information about your practice areas. Every ad and landing page is approved by your firm before launch.",
  },
  market: {
    intro: (
      <>
        Figures from the Federal Bar (BRAK) and the Federal Statistical Office (Destatis) show the size of the profession and how often people need help after a road accident.
      </>
    ),
    facts: [
      { label: "Admitted lawyers in Germany, 1 January 2026", value: "167,547", source: "BRAK membership statistics 2026", url: BRAK_STATS },
      { label: "Specialist lawyers (Fachanwälte), 1 January 2026", value: "47,436", source: "BRAK membership statistics 2026", url: BRAK_STATS },
      { label: "Fachanwälte for labour law, the largest field", value: "11,253", source: "BRAK membership statistics 2026", url: BRAK_STATS },
      { label: "Road accidents with personal injury, 2025", value: "297,364", source: "Destatis, accidents and casualties", url: DESTATIS },
      { label: "People injured in road traffic, 2025", value: "371,109", source: "Destatis, accidents and casualties", url: DESTATIS },
      { label: "People killed in road traffic, 2025", value: "2,832", source: "Destatis, accidents and casualties", url: DESTATIS },
    ],
    outro: (
      <>
        After labour law, the largest specialist fields are family law (8,314 Fachanwälte) and tax law (4,584). Of the 371,109 people injured on the roads in 2025, 49,156 were seriously injured.
      </>
    ),
  },
  caseTitle: ["What we set up for", "German firms"],
  caseIntro: (
    <>
      Campaigns are built around your practice areas, for example labour law, family law or traffic law, with objective ads and a screening form for each area. See how we run <Link href="/law-firm-digital-marketing" className={A}>law firm digital marketing</Link>.
    </>
  ),
  caseTypes: [
    { title: "Facebook and Instagram ads", text: "Objective ads in your firm's own ad account, approved by your firm.", href: "/facebook-ads-for-lawyers" },
    { title: "Screening and intake", text: "Questions on the matter and deadlines, then fast follow-up.", href: "/legal-intake" },
    { title: "Tracking to new mandates", text: "Each new mandate tied back to the ad that produced it.", href: "/tracking-and-attribution" },
    { title: "Legal lead generation", text: "How enquiries are generated, screened and delivered.", href: "/legal-lead-generation" },
  ],
  proofTitle: INTL_PROOF_TITLE,
  proofIntro:
    "We have not published results from German firms yet. These are US campaigns: 530 leads in 7 days for a Texas personal injury firm, 76 MVA leads in 5 days and 203 MVA leads in 21 days. Past results do not guarantee future results.",
  approach: {
    title: "How we run campaigns for German firms",
    paras: [
      "We start with your practice areas and what your firm can prove expertise in. Ads give objective information about what your firm does, use the Fachanwalt title only where your bar has granted it, and name clients or cases only with their explicit consent. We do not advertise success fees or fees below the RVG.",
      "Campaigns run in your firm's own Meta ad account. Our fee is a flat management fee, not a payment per lead or per mandate, so it is not a benefit for the referral of cases.",
      <>Enquiries are screened, followed up fast and tracked to new mandates. Read about <Link href="/legal-intake" className={A}>legal intake</Link> and <Link href="/tracking-and-attribution" className={A}>tracking and attribution</Link>.</>,
    ],
  },
  nearby: {
    title: "German markets we cover",
    intro: "Campaigns can cover one state or focus on the cities where your firm takes mandates, including:",
    places: ["Berlin", "Hamburg", "Munich", "Cologne", "Frankfurt", "Stuttgart", "Düsseldorf", "Leipzig", "Dortmund", "Essen"],
  },
  links: [
    { label: "Law firm marketing (US)", href: "/law-firm-marketing" },
    { label: "All law firm pages", href: "/law-firms" },
    { label: "Facebook ads for lawyers", href: "/facebook-ads-for-lawyers" },
    { label: "Law firm digital marketing", href: "/law-firm-digital-marketing" },
    { label: "Legal intake", href: "/legal-intake" },
    { label: "Tracking and attribution", href: "/tracking-and-attribution" },
  ],
  siblings: INTL_SIBLINGS,
  regulator: "your bar (Rechtsanwaltskammer)",
  formNote: "Every campaign is planned around the BRAO and BORA advertising rules and approved by your firm.",
  pricing: INTL_PRICING,
  hideCostTable: true,
  faqs: [
    { q: "Can German lawyers advertise on Facebook and Instagram?", a: "Yes, within limits. §43b BRAO allows advertising that gives objective information about the practice and is not aimed at winning a client in a specific case, and §6 BORA bans misleading publicity." },
    { q: "Can we use client cases or testimonials in ads?", a: "Only with the clients' explicit consent, under §6 BORA." },
    { q: "Can an ad say Fachanwalt or specialist?", a: "Only if the bar has granted the Fachanwalt title, for at most three fields. Other practice areas may be named only with provable special knowledge, and never in a way that could be confused with a Fachanwalt title (§7 BORA)." },
    { q: "Why do you not charge per lead?", a: "§49b(3) BRAO bans paying part of the fees or other benefits in return for the referral of cases. We charge a flat management fee for ads in your firm's own account." },
    { q: "Can we advertise no win, no fee?", a: "Generally no. §49b(2) BRAO bans success fees except in the narrow cases in §4a RVG, and §49b(1) BRAO bars charging less than the statutory fees." },
    { q: "Do you have results from German firms?", a: "Not yet published. Our published legal results are US campaigns, including 530 leads in 7 days for a Texas personal injury firm." },
  ],
};

export default function GermanyLawFirmMarketingPage() {
  return <CityPage c={config} />;
}

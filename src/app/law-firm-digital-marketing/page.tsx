import type { Metadata } from "next";
import Link from "next/link";
import { BarChart3, ClipboardCheck, Globe, Mail, Megaphone, Search, Star, Timer } from "lucide-react";
import { PillarPage, type PillarPageConfig } from "@/components/leads/PillarPage";
import { pageMeta } from "@/lib/seo";

const PATH = "/law-firm-digital-marketing";
const A = "font-bold text-purple-700 underline underline-offset-4";

export const metadata: Metadata = pageMeta({
  title: "Law Firm Digital Marketing | Scale With Ads",
  description:
    "Law firm digital marketing explained: the 6 channels, what each one does, where to start and how to measure it on cost per signed case.",
  path: PATH,
});

const config: PillarPageConfig = {
  path: PATH,
  updated: "2026-12-02",
  parent: ["Law Firm Marketing", "/law-firm-marketing"],
  crumb: "Law Firm Digital Marketing",
  chip: "For law firm owners and marketing managers",
  h1: ["", "Law Firm Digital Marketing", "Measured in Signed Cases"],
  intro: (
    <>
      Most law firms already have a website, a few ads and a list of leads nobody called back. The parts exist, but they do not work as one system. This page explains each online channel in plain terms, shows which ones we run in <strong className="text-stone-950">your firm&apos;s own accounts</strong>, and gives you one number to judge all of them.
    </>
  ),
  answerQuestion: "What is law firm digital marketing?",
  answer:
    "Law firm digital marketing is every online activity a firm uses to reach people who need a lawyer and turn them into signed clients. It covers paid social ads, paid search ads, search engine optimization, the firm's website, follow-up by text and email, and online reviews. Each channel should be judged on what a signed case costs.",
  bullets: ["6 channels explained", "Where to start", "One number to measure"],
  industry: "Law firm digital marketing",
  formTitle: "Get a digital marketing plan",
  service: {
    name: "Law firm digital marketing",
    serviceType: "Digital marketing for law firms",
    description: "Paid social ads, paid search ads, landing pages, intake follow-up and signed-case tracking for law firms, run in the firm's own ad accounts.",
  },
  proofTitle: "Published results from our legal campaigns",
  proofIntro:
    "These results come from Facebook and Instagram campaigns we ran for law firms: 530 leads in 7 days for a Texas personal injury firm, 76 MVA leads in 5 days and 203 MVA leads in 21 days. Click a result to see the dashboard.",
  sections: [
    {
      id: "who",
      eyebrow: "Who it is for",
      title: ["Who this guide", "is for"],
      paras: [
        "This page is for firms that want more cases from online channels and are not sure which channel deserves the next dollar. It is written for consumer practice areas, where the client is a person and not a company.",
      ],
      list: [
        "Personal injury and accident firms",
        "Workers compensation and mass tort practices",
        "Firms that tried one channel and saw leads but few cases",
        "Marketing managers who report results to partners",
      ],
    },
    {
      id: "channels",
      eyebrow: "The channels",
      title: ["Digital marketing for law firms:", "the 6 channels"],
      paras: [
        "Digital marketing for law firms comes down to six channels. Each reaches people at a different moment and takes a different amount of time to produce cases. The table shows what each one does and whether we run it for you.",
      ],
      table: {
        caption: "The 6 digital marketing channels for law firms",
        head: ["Channel", "What it does", "Time to first cases", "Do we run it?"],
        rows: [
          ["Paid social ads (Facebook, Instagram)", "Reaches people by area and interest, often before they search", "Days to weeks", "Yes"],
          ["Paid search ads (Google)", "Reaches people who are searching for a lawyer right now", "Days to weeks", "Yes"],
          ["Landing pages and forms", "Turns a click into a screened inquiry", "Works from launch", "Yes, with every campaign"],
          ["Text and email follow-up", "Contacts each inquiry within seconds and keeps following up", "Works from launch", "Yes, with every campaign"],
          ["Search engine optimization", "Earns unpaid visits from Google over time", "Months", "No"],
          ["Website design and reviews", "Builds trust once someone looks your firm up", "Ongoing", "No"],
        ],
      },
    },
    {
      id: "how",
      eyebrow: "How it works",
      title: ["How we run digital marketing", "for a law firm"],
      paras: [
        "We run the paid channels and everything that happens between the click and the first call. Here is the process, step by step.",
      ],
      steps: [
        { title: "Strategy call", text: "We map your practice areas, target states or counties, intake capacity and what a signed case is worth." },
        { title: "Channel choice", text: "We pick paid social, paid search or both, based on your case types and how fast your team can call." },
        { title: "Ads and landing pages", text: "One campaign per case type, with ads and a page your firm reviews and approves before launch." },
        { title: "Screening and follow-up", text: "Qualifying questions on every form, then an instant text and email to each new inquiry." },
        { title: "Launch", text: "Campaigns typically go live 14 to 21 days after the kickoff call, in your firm's own ad accounts." },
        { title: "Weekly review", text: "We track each inquiry to a signed case and move budget toward what signs." },
      ],
    },
    {
      id: "start",
      eyebrow: "Where to start",
      title: ["Digital marketing for lawyers:", "where should you start?"],
      paras: [
        "Digital marketing for lawyers works best when you fix the order. A firm that buys traffic before it can answer inquiries quickly pays for leads that sign with someone else. Start from the end of the funnel and work back.",
        <>Once follow-up and tracking are in place, add one paid channel. Our comparison of <Link href="/facebook-ads-vs-google-ads-for-lawyers" className={A}>Facebook ads vs Google ads for lawyers</Link> explains how to choose, and <Link href="/law-firm-advertising" className={A}>law firm advertising</Link> covers the rules every ad has to follow.</>,
      ],
      cards: [
        { icon: Timer, title: "1. Fast follow-up", text: "Decide who calls a new inquiry and how quickly, before any ad runs.", href: "/legal-intake" },
        { icon: BarChart3, title: "2. Tracking", text: "Record every inquiry and its outcome, so you can see which source signs cases.", href: "/tracking-and-attribution" },
        { icon: Megaphone, title: "3. Paid social", text: "Reach people in your area shortly after an accident or injury.", href: "/facebook-ads-for-lawyers" },
        { icon: Search, title: "4. Paid search", text: "Reach people who are looking for a lawyer today.", href: "/google-ads-for-lawyers" },
        { icon: ClipboardCheck, title: "5. Screening", text: "Tighten the form questions as you learn which inquiries qualify." },
        { icon: Globe, title: "6. Slower channels", text: "Add search engine optimization and content once the paid system pays for itself." },
      ],
    },
    {
      id: "measure",
      eyebrow: "Measurement",
      title: ["How do you measure", "law firm digital marketing?"],
      paras: [
        "Clicks, impressions and even cost per lead only describe the top of the funnel. The number that compares every channel fairly is cost per signed case: what you spent on a source, divided by the cases you signed from it in the same period.",
        <>You can work it out with your own numbers in our free <Link href="/cost-per-signed-case-calculator" className={A}>cost per signed case calculator</Link>. For the wider picture of how the pieces fit, see <Link href="/law-firm-marketing" className={A}>law firm marketing</Link>.</>,
      ],
      list: [
        "Cost per lead: ad spend divided by inquiries",
        "Qualified rate: the share of inquiries that meet your criteria",
        "Sign rate: the share of inquiries that become clients",
        "Cost per signed case: spend divided by signed cases",
      ],
    },
    {
      id: "compare",
      eyebrow: "Compared",
      title: ["A marketing agency vs", "doing it in-house"],
      paras: [
        "The main alternative to hiring an agency is running digital marketing with your own staff. Neither is right for every firm. The honest difference is time, skill and who is accountable for the result.",
        <>For the parts we do not run, our guides cover what to look for: <Link href="/blog/best-law-firm-websites" className={A}>best law firm websites</Link>, <Link href="/blog/law-firm-branding" className={A}>law firm branding</Link> and the role of an <Link href="/blog/intake-specialist" className={A}>intake specialist</Link>.</>,
      ],
      cards: [
        { icon: Mail, title: "In-house", text: "Full control and no agency fee, but someone on staff has to build, test and watch campaigns every week." },
        { icon: Star, title: "Agency", text: "A team that does this daily, for a management fee. Make sure the ad accounts and data stay in your firm's name." },
      ],
    },
  ],
  pricing: [
    "You pay each ad platform directly for ad spend, from your firm's own account.",
    "Our management fee is scoped on the strategy call, based on your case types, areas and budget.",
    "Landing pages, screening forms and intake follow-up are included in the build.",
    "You own the ad accounts, pages and lead data, with no long-term lock-in.",
  ],
  faqs: [
    { q: "What is law firm digital marketing?", a: "It is the set of online channels a law firm uses to reach people who need legal help and turn them into signed clients. The main ones are paid social ads, paid search ads, search engine optimization, the firm's website, text and email follow-up, and online reviews." },
    { q: "Which digital marketing channel is best for a law firm?", a: "There is no single best channel. Paid search reaches people who are already looking for a lawyer. Paid social reaches people earlier, before they search. Search engine optimization takes months but keeps working. Most firms combine one fast paid channel with one slower channel and compare them on cost per signed case." },
    { q: "How much does digital marketing cost for a law firm?", a: "It depends on your market, case types and channels, so we do not quote a fixed price here. With us you pay the ad platforms directly for ad spend, plus a management fee scoped on a call. In our published Meta campaigns, legal leads cost $17.13 to $26.93 each." },
    { q: "How long does law firm digital marketing take to work?", a: "Paid ads can produce inquiries within days of launch. Our campaigns typically go live 14 to 21 days after the kickoff call. Search engine optimization usually takes months. In every channel, signed cases depend on how quickly your intake team calls each new inquiry." },
    { q: "Do you offer SEO or website design for law firms?", a: "No. We run paid social and paid search campaigns, build the landing pages and screening forms those campaigns need, and set up intake follow-up and tracking. We do not sell search engine optimization or full website design, so we will tell you when one of those is the better next step." },
    { q: "Is digital marketing for lawyers regulated?", a: "Yes. Online ads, landing pages and social posts that promote legal services count as attorney advertising, so your state bar's rules apply. They cover misleading claims, promises about results, testimonials and required information. Your firm should review and approve every ad and page before it goes live." },
  ],
  faqTitle: "law firm digital marketing.",
  finalTitle: "Get a digital marketing plan for your firm",
  finalBullets: ["Which channel fits your case types and intake", "What to fix before spending more on ads", "No obligation, no long-term lock-in"],
  related: [
    { kind: "Service", title: "Law firm marketing", text: "How ads, intake and tracking fit together for a law firm.", href: "/law-firm-marketing" },
    { kind: "Service", title: "Law firm advertising", text: "Ad channels compared, and the rules every ad must follow.", href: "/law-firm-advertising" },
    { kind: "Service", title: "Personal injury lawyer marketing", text: "The full marketing system for personal injury firms.", href: "/personal-injury-marketing" },
  ],
};

export default function LawFirmDigitalMarketingPage() {
  return <PillarPage c={config} />;
}

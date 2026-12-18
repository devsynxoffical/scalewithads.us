import type { Metadata } from "next";
import Link from "next/link";
import { BadgeCheck, Eye, FileText, MessageSquare, Scale, ShieldCheck } from "lucide-react";
import { PillarPage, type PillarPageConfig } from "@/components/leads/PillarPage";
import { pageMeta } from "@/lib/seo";

const PATH = "/law-firm-advertising";
const A = "font-bold text-purple-700 underline underline-offset-4";

export const metadata: Metadata = pageMeta({
  title: "Law Firm Advertising: Channels, Rules and Costs",
  description:
    "Law firm advertising explained: 7 ad channels compared, the rules every attorney ad must follow, how costs work and how to judge results.",
  path: PATH,
});

const config: PillarPageConfig = {
  path: PATH,
  updated: "2026-12-02",
  parent: ["Law Firm Marketing", "/law-firm-marketing"],
  crumb: "Law Firm Advertising",
  chip: "Paid advertising for law firms",
  h1: ["", "Law Firm Advertising", "That Follows the Rules and Signs Cases"],
  intro: (
    <>
      Advertising is the part of marketing you pay for directly: you buy attention, and you can switch it on or off. For a law firm it also has to follow state bar rules. This page compares the main ad channels, explains those rules in plain terms and shows how we run paid campaigns in <strong className="text-stone-950">your firm&apos;s own ad accounts</strong>.
    </>
  ),
  answerQuestion: "What is law firm advertising?",
  answer:
    "Law firm advertising is any paid message that promotes a firm's legal services, such as search ads, social media ads, television, radio, billboards and directory listings. It is regulated by each state bar. Ads must not be false or misleading, and firms should judge every channel on what a signed case costs, not on reach.",
  bullets: ["7 channels compared", "The rules in plain terms", "Run in your own accounts"],
  industry: "Law firm advertising",
  formTitle: "Get an advertising plan",
  service: {
    name: "Law firm advertising",
    serviceType: "Paid advertising for law firms",
    description: "Paid social and paid search advertising for law firms, with landing pages, screening and intake follow-up, run in the firm's own ad accounts.",
  },
  proofTitle: "Published results from our legal ad campaigns",
  proofIntro:
    "These are Facebook and Instagram ad campaigns we ran for law firms: 530 leads in 7 days for a Texas personal injury firm, 76 MVA leads in 5 days and 203 MVA leads in 21 days. Click a result for the dashboard.",
  sections: [
    {
      id: "rules-by-state",
      eyebrow: "Rules by state",
      title: ["Law firm advertising rules", "in five big states"],
      paras: [
        "Every channel on this page, from TV to Facebook, falls under the same attorney advertising rules, and those rules change by state. Two of the five biggest personal injury markets make firms file ads with the bar; the other three do not in their Rule 7 series. All five require the ad to name a responsible lawyer or firm.",
        <>The table is a summary, not legal advice. Our <Link href="/blog/attorney-advertising-rules" className={A}>attorney advertising rules</Link> guide covers each state in detail, with links to the official rules. For ready-to-adapt templates, see our <Link href="/blog/law-firm-advertising-examples" className={A}>law firm advertising examples</Link>.</>,
      ],
      table: {
        caption: "Law firm advertising rules in five states",
        head: ["State", "Filing with the bar", "Label on targeted solicitations"],
        rows: [
          ["Texas", "Within 10 days after first use, $100 fee", "ADVERTISEMENT, first word"],
          ["Florida", "Many ads at least 20 days before first use", "Advertisement, first in targeted social ads and texts"],
          ["California", "None in Rules 7.1 to 7.5", "Advertisement, or similar words"],
          ["Illinois", "None in Rules 7.1 to 7.3", "Advertising Material"],
          ["Pennsylvania", "None in Rules 7.1 to 7.3", "No label stated in Rules 7.1 to 7.3"],
        ],
      },
    },
    {
      id: "who",
      eyebrow: "Who it is for",
      title: ["Who this page", "is for"],
      paras: [
        "This page is for firms that are about to spend money on ads, or already do and want to know whether the money is working. It focuses on consumer practice areas such as personal injury, workers compensation and mass torts.",
        <>New to one of these areas? Read our plain-English guide to what a <Link href="/blog/what-is-a-mass-tort" className={A}>mass tort</Link> is. If you are still naming the firm, the same advertising rules apply to <Link href="/blog/law-firm-names" className={A}>law firm names</Link>.</>,
      ],
      list: [
        "Firms choosing their first paid channel",
        "Firms moving budget from television or billboards to online ads",
        "Firms that buy leads and want to own the source instead",
        "Partners who approve ads and want to know the rules",
      ],
    },
    {
      id: "channels",
      eyebrow: "Channels compared",
      title: ["Law firm advertising", "channels compared"],
      paras: [
        "Every channel buys a different kind of attention. Some reach people who are looking for a lawyer today. Others build recall for the day they need one. The table compares them on the points that change how you budget.",
      ],
      table: {
        caption: "Law firm advertising channels compared",
        head: ["Channel", "Who it reaches", "How you pay", "Can you track signed cases?"],
        rows: [
          ["Google search ads", "People searching for a lawyer now", "Per click", "Yes, by campaign and keyword"],
          ["Facebook and Instagram ads", "People in your area who match an audience", "Per impression or result", "Yes, by campaign and ad"],
          ["Television", "A broad local audience", "Per spot", "Only roughly, by call volume"],
          ["Radio and streaming audio", "Commuters and local listeners", "Per spot", "Only roughly"],
          ["Billboards and transit", "People who pass the location", "Per period", "Only roughly"],
          ["Legal directories", "People comparing lawyers on a listing site", "Subscription or per lead", "Partly, by listing"],
          ["Lead vendors", "Whoever the vendor's own ads reach", "Per lead", "Yes, but the source is not yours"],
        ],
      },
    },
    {
      id: "how",
      eyebrow: "How it works",
      title: ["How we run advertising", "for a law firm"],
      paras: [
        <>We run the two channels where every dollar can be tracked to a signed case: <Link href="/facebook-ads-for-lawyers" className={A}>Facebook ads for lawyers</Link> and <Link href="/google-ads-for-lawyers" className={A}>Google Ads for lawyers</Link>. The process is the same for both.</>,
      ],
      steps: [
        { title: "Strategy call", text: "Case types, target areas, monthly budget and what a signed case is worth to your firm." },
        { title: "Compliance review", text: "We list your state's ad requirements with you, and your firm stays the final approver." },
        { title: "Creative and pages", text: "Ads and a landing page for each case type, written without promises about outcomes." },
        { title: "Screening", text: "Form questions that filter out inquiries your firm cannot help." },
        { title: "Launch", text: "Campaigns typically go live 14 to 21 days after kickoff, in your firm's own ad account." },
        { title: "Optimize", text: "Each week, budget moves toward the ads that produce signed cases." },
      ],
    },
    {
      id: "rules",
      eyebrow: "The rules",
      title: ["What rules apply to", "attorney advertising?"],
      paras: [
        "Lawyer advertising is regulated state by state. Most states base their rules on the American Bar Association's Model Rules of Professional Conduct, then add their own requirements. Model Rule 7.1 bars false or misleading communications about a lawyer's services. Model Rule 7.2 covers advertising itself, and Model Rule 7.3 covers direct solicitation.",
        <>The points below are common across states, but they are not legal advice and your state may add more. Our guide to <Link href="/blog/attorney-advertising-rules" className={A}>attorney advertising rules</Link> compares five states from the official rules, and <Link href="/blog/can-lawyers-advertise-on-facebook" className={A}>can lawyers advertise on Facebook</Link> covers Facebook ads.</>,
      ],
      cards: [
        { icon: ShieldCheck, title: "Nothing false or misleading", text: "Every claim in the ad and on the landing page must be true and not leave a wrong impression." },
        { icon: Scale, title: "No promised outcomes", text: "Ads should not guarantee a result or suggest that past results predict a new case." },
        { icon: BadgeCheck, title: "Identify who is responsible", text: "The Model Rules call for the name and contact details of a lawyer or firm responsible for the ad." },
        { icon: MessageSquare, title: "Care with testimonials", text: "Many states restrict or require disclaimers on client testimonials and endorsements." },
        { icon: FileText, title: "Filing and records", text: "Some states require ads to be filed with the bar or kept on record for a set time." },
        { icon: Eye, title: "Your firm approves", text: "An agency can draft the ad, but the lawyer remains responsible for what runs." },
      ],
    },
    {
      id: "cost",
      eyebrow: "Costs",
      title: ["How much does law firm advertising", "cost?"],
      paras: [
        "There are two costs: what you pay the platform or media owner, and what you pay whoever builds and manages the campaign. Online ads can start with a small daily budget, so a firm can test first and raise spend when the numbers work.",
        <>We do not publish a price list, because the fee depends on case types, areas and budget. For reference, legal leads in our published Meta campaigns cost $17.13, $18.69 and $26.93 each. Use the <Link href="/cost-per-signed-case-calculator" className={A}>cost per signed case calculator</Link> to turn any lead cost into a cost per client.</>,
      ],
      list: [
        "Ad spend: paid directly to the platform from your firm's account",
        "Management fee: scoped on the strategy call",
        "Creative, landing pages and follow-up: part of the build",
        "The number to watch: cost per signed case",
      ],
    },
    {
      id: "compare",
      eyebrow: "Compared",
      title: ["Advertising vs", "buying leads"],
      paras: [
        "The main alternative to running your own ads is buying leads from a vendor. With a vendor you rent access to someone else's advertising. With your own campaigns you own the ad account, the audience data and every lead it produces.",
        <>We explain the trade-offs in <Link href="/pay-per-lead-for-attorneys" className={A}>pay per lead for attorneys</Link>. To see how advertising fits with intake and tracking, go to <Link href="/law-firm-marketing" className={A}>law firm marketing</Link> or <Link href="/law-firm-digital-marketing" className={A}>law firm digital marketing</Link>.</>,
      ],
      table: {
        caption: "Running your own ads compared with buying leads",
        head: ["", "Your own advertising", "Buying leads"],
        rows: [
          ["What you pay for", "Ad spend and a management fee", "Each lead delivered"],
          ["Who sees the ads before they run", "Your firm approves them", "Usually only the vendor"],
          ["Who else gets the lead", "No one", "Possibly other firms"],
          ["What you keep if you stop", "The account, ads and data", "Only the leads you bought"],
        ],
      },
    },
  ],
  pricing: [
    "You pay Meta or Google directly for ad spend, from your firm's own ad account.",
    "Our management fee is scoped on the strategy call, based on your case types, areas and budget.",
    "Ads, landing pages, screening forms and intake follow-up are part of the build.",
    "You own the accounts and all the data, with no long-term lock-in.",
  ],
  faqs: [
    { q: "What is law firm advertising?", a: "It is any paid message that promotes a law firm's services. Common forms are search ads, social media ads, television and radio spots, billboards and paid directory listings. Each state bar regulates it, so every ad must be truthful and must follow the rules of the states where it runs." },
    { q: "Are law firms allowed to advertise?", a: "Yes. Lawyers in the United States may advertise, subject to their state bar's rules. Those rules generally bar false or misleading statements and promises about results, and they often cover testimonials, required firm information and record keeping. Check your own state's rules before any ad goes live." },
    { q: "What is the best advertising for a law firm?", a: "It depends on your practice area and intake. Search ads reach people who are already looking for a lawyer. Social ads reach people in your area before they search. Television and billboards build local recall. Compare channels by what each signed case costs, not by reach." },
    { q: "How much should a law firm spend on advertising?", a: "There is no figure that fits every firm, and we will not invent one. Work backward from what a signed case is worth and what it costs to get one. Start with a budget you can sustain for several weeks, then increase it when cost per signed case is acceptable." },
    { q: "Who is responsible for the content of a law firm ad?", a: "The lawyer or firm. An agency can write and manage the ads, but responsibility for following the advertising rules stays with the attorney. That is why we send every ad and landing page to your firm for review and approval before it runs." },
    { q: "Do you run TV, radio or billboard advertising?", a: "No. We run Facebook, Instagram and Google campaigns, where each inquiry can be tracked from the ad to a signed case. We build the landing pages, screening forms and follow-up those campaigns need. For broadcast or outdoor media you would work with a media buyer." },
  ],
  faqTitle: "law firm advertising.",
  finalTitle: "Get an advertising plan for your firm",
  finalBullets: ["Which paid channel to start with", "The compliance points to check in your state", "No obligation, no long-term lock-in"],
  related: [
    { kind: "Service", title: "Law firm marketing", text: "How ads, intake and tracking fit together for a law firm.", href: "/law-firm-marketing" },
    { kind: "Service", title: "Law firm digital marketing", text: "The 6 online channels and where to start.", href: "/law-firm-digital-marketing" },
    { kind: "Guide", title: "Facebook ads vs Google ads for lawyers", text: "Side by side, and how to choose.", href: "/facebook-ads-vs-google-ads-for-lawyers" },
  ],
};

export default function LawFirmAdvertisingPage() {
  return <PillarPage c={config} />;
}

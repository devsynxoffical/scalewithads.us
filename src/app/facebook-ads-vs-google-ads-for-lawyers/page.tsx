import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Filter, Layers, Search, Smartphone, Target, Users, Wallet } from "lucide-react";
import { PillarPage, type PillarPageConfig } from "@/components/leads/PillarPage";
import { pageMeta } from "@/lib/seo";

const PATH = "/facebook-ads-vs-google-ads-for-lawyers";
const A = "font-bold text-purple-700 underline underline-offset-4";

export const metadata: Metadata = pageMeta({
  title: "Facebook Ads vs Google Ads for Lawyers Compared",
  description:
    "Facebook ads vs Google ads for lawyers: who each reaches, how you pay, where budget gets wasted and how to choose for a personal injury firm.",
  path: PATH,
});

const config: PillarPageConfig = {
  path: PATH,
  updated: "2026-11-30",
  parent: ["Law Firm Marketing", "/law-firm-marketing"],
  crumb: "Facebook Ads vs Google Ads for Lawyers",
  chip: "Channel comparison",
  h1: ["", "Facebook Ads vs Google Ads for Lawyers:", "Which Should Your Firm Run?"],
  intro: (
    <>
      Both platforms can bring a law firm cases, and they do it in opposite ways. Google answers a search. Facebook starts the conversation. This comparison explains the difference in plain terms, so you can decide where your first dollar goes. We run both, in <strong className="text-stone-950">your firm&apos;s own accounts</strong>.
    </>
  ),
  answerQuestion: "Are Facebook ads or Google ads better for lawyers?",
  answer:
    "Neither is better for every firm. Google ads reach people who are searching for a lawyer right now, so intent is high and clicks are expensive. Facebook ads reach people by area and interest before they search, so leads need screening but competition can be lower. Many personal injury firms run both and compare them on cost per signed case.",
  bullets: ["Side-by-side table", "Where budget is wasted", "How to choose"],
  industry: "Facebook ads vs Google ads",
  formTitle: "Get a channel plan for your firm",
  service: {
    name: "Facebook ads vs Google ads for lawyers",
    serviceType: "Law firm advertising channel comparison",
    description: "A comparison of Facebook ads and Google ads for law firms: audience, intent, cost model, risks and how to choose for a personal injury practice.",
  },
  proofTitle: "Our published Facebook ads results",
  proofIntro:
    "These published results are from Facebook and Instagram campaigns for law firms. We have not published Google Ads results yet, so this comparison describes how each channel works, not a head-to-head test.",
  sections: [
    {
      id: "who",
      eyebrow: "Who this is for",
      title: ["Who should read", "this comparison"],
      paras: [
        "This page is for law firm owners and marketing managers deciding between the two biggest ad platforms, or wondering whether to add the second one. It focuses on personal injury and other consumer practice areas.",
      ],
      list: [
        "Firms choosing a first paid channel",
        "Firms running Google ads and considering Facebook",
        "Firms running Facebook ads and considering Google",
        "Firms that want one way to compare both",
      ],
    },
    {
      id: "table",
      eyebrow: "Side by side",
      title: ["Facebook ads vs Google ads", "at a glance"],
      paras: [
        "The table covers the differences that change how a campaign is built and judged. Neither column is the winner. They describe two different jobs.",
      ],
      table: {
        caption: "Facebook ads compared with Google ads for law firms",
        head: ["", "Facebook and Instagram ads", "Google search ads"],
        rows: [
          ["Who sees the ad", "People in your area who match an audience", "People who typed a search"],
          ["Timing", "Often before they look for a lawyer", "When they are actively looking"],
          ["Intent", "Lower at first, built with screening", "High"],
          ["How you pay", "Per impression or result", "Per click"],
          ["What the ad is", "Video or image with text", "Text in the search results"],
          ["Where budget is wasted", "Unqualified form fills", "Clicks on irrelevant searches"],
          ["What makes it work", "Audience research, creative, fast follow-up", "Keyword choice, negatives, landing pages"],
        ],
      },
    },
    {
      id: "how",
      eyebrow: "How to choose",
      title: ["How to choose between Facebook", "and Google ads"],
      paras: [
        "Work through these steps in order. Most firms find the answer by step 3, and the rest tell you how to test it safely.",
      ],
      steps: [
        { title: "Start with your case type", text: "Ask whether people search for this problem or whether it has to be brought to them." },
        { title: "Check your intake speed", text: "Both channels need fast follow-up, so be honest about how quickly your team can call." },
        { title: "Look at local competition", text: "Search costs rise where many firms bid on the same terms." },
        { title: "Pick one channel first", text: "Run it long enough to see signed cases, not only leads." },
        { title: "Track to signed cases", text: "Record the outcome of every lead from each channel." },
        { title: "Add the second channel", text: "Then compare the two on cost per signed case and shift budget." },
      ],
    },
    {
      id: "facebook",
      eyebrow: "Facebook",
      title: ["When do Facebook ads work better", "for a law firm?"],
      paras: [
        <>Facebook ads fit case types where the person may not have started looking yet, such as a recent accident, a workplace injury or a mass tort they have not heard about. You reach them by location and interest, and a short form screens the inquiry. See how we run <Link href="/facebook-ads-for-lawyers" className={A}>Facebook ads for lawyers</Link>.</>,
      ],
      cards: [
        { icon: Users, title: "Reach before the search", text: "People see the ad before they compare firms on Google." },
        { icon: Smartphone, title: "Video and image", text: "Room to explain the situation and the next step." },
        { icon: Filter, title: "Screening built in", text: "The form asks qualifying questions before intake calls." },
        { icon: Layers, title: "One campaign per case type", text: "Separate ads for accidents, workers comp and mass tort." },
      ],
    },
    {
      id: "google",
      eyebrow: "Google",
      title: ["When do Google ads work better", "for a law firm?"],
      paras: [
        <>Google ads fit moments when someone is already searching for a lawyer and wants to call today. The work is in choosing searches worth paying for and blocking the rest. See how we structure <Link href="/google-ads-for-lawyers" className={A}>Google Ads for lawyers</Link>.</>,
        <>Whichever you choose, measure it the same way. The <Link href="/cost-per-signed-case-calculator" className={A}>cost per signed case calculator</Link> shows what each signed client costs from each channel, and <Link href="/law-firm-marketing" className={A}>law firm marketing</Link> covers how the channels fit together.</>,
      ],
      cards: [
        { icon: Search, title: "High intent", text: "The person is looking for legal help right now." },
        { icon: Target, title: "Keyword control", text: "You choose the searches and exclude the wasteful ones." },
        { icon: Clock, title: "Immediate demand", text: "Good for firms that can answer the phone at once." },
        { icon: Wallet, title: "Pay per click", text: "Costs are easy to see, and easy to waste without negatives." },
      ],
    },
  ],
  pricing: [
    "On either platform, you pay the platform directly for ad spend from your firm's own account.",
    "Our management fee is scoped on the strategy call, based on your case types, areas and budget.",
    "Landing pages, screening forms and intake follow-up are part of the build on both channels.",
    "You own both accounts and all the data, with no long-term lock-in.",
  ],
  faqs: [
    { q: "Are Facebook ads or Google ads better for lawyers?", a: "It depends on the case type and the firm. Google ads reach people who are already searching for a lawyer, so intent is high and clicks cost more. Facebook ads reach people earlier, by area and interest, and rely on screening. Many firms run both and compare cost per signed case." },
    { q: "Which is cheaper for a law firm, Facebook or Google ads?", a: "There is no fixed answer. Search is priced per click and Facebook leads per result, so the two are not directly comparable until you track signed cases. In our published Facebook campaigns, legal leads cost $17.13 to $26.93 each. We have no published Google Ads results to compare." },
    { q: "Should a personal injury firm run both?", a: "Often yes, once one channel is working. The two reach people at different moments, so they overlap less than you might expect. Start with one, track every lead to a signed case, then add the second and move budget toward the channel with the lower cost per signed case." },
    { q: "Do Facebook leads convert as well as Google leads?", a: "A Google lead has usually decided to look for a lawyer, so it starts warmer. A Facebook lead responded to an ad, so screening questions and a fast call do more of the work. With both in place, firms can sign cases from either channel." },
    { q: "Which should a new law firm start with?", a: "Start with the channel your intake can serve well. If you can answer calls immediately and your area is not crowded with advertisers, search is a direct route. If you want to reach people before they search, start with Facebook and a strong screening form." },
    { q: "Do the same advertising rules apply to both?", a: "Yes. An ad on Facebook or Google is attorney advertising, so your state bar's rules apply to both. That covers misleading claims, promises about results, testimonials and required information such as the responsible lawyer or firm. Your firm should approve every ad before it runs." },
  ],
  faqTitle: "Facebook vs Google ads.",
  finalTitle: "Get a channel plan for your firm",
  finalBullets: ["Which channel fits your case types and intake", "How the two could work together", "No obligation, no long-term lock-in"],
  related: [
    { kind: "Service", title: "Facebook ads for lawyers", text: "How we run Meta ads for law firms, with published results.", href: "/facebook-ads-for-lawyers" },
    { kind: "Service", title: "Google Ads for lawyers", text: "Search campaigns for PI firms, in your own account.", href: "/google-ads-for-lawyers" },
    { kind: "Service", title: "Law firm marketing", text: "How the channels, intake and tracking fit together.", href: "/law-firm-marketing" },
  ],
};

export default function FacebookVsGoogleAdsForLawyersPage() {
  return <PillarPage c={config} />;
}

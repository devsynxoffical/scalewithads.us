/**
 * Blog articles. Body blocks are rendered by src/app/blog/[slug]/page.tsx.
 * Inline links use [text](/path). Only use figures that are published elsewhere
 * on this site (e.g. the /metalto case study); never invent statistics.
 */
import { GUIDE_POSTS } from "./blog-guides";

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "callout"; title: string; text: string }
  | { type: "table"; caption: string; head: string[]; rows: string[][] };

export type Post = {
  slug: string;
  title: string;
  /** Meta title (keep under ~60 characters). */
  metaTitle: string;
  description: string;
  category: string;
  datePublished: string; // ISO date
  dateModified: string;
  primaryKeyword: string;
  related: { label: string; href: string };
  /** Shown as a visible FAQ section and marked up as FAQPage. Answers must match the article. */
  faqs: { q: string; a: string }[];
  body: Block[];
};

export const BLOG_AUTHOR = "Scale With Ads™ Team";

export const POSTS: Post[] = [
  {
    slug: "find-hidden-facebook-interests",
    title: "How to Find Hidden Facebook Interests Your Competitors Aren't Targeting",
    metaTitle: "How to Find Hidden Facebook Interests (Step-by-Step)",
    description:
      "A practical workflow for finding hidden Facebook interests in Ads Manager, building tighter interest stacks and testing them without wasting budget.",
    category: "Meta Ads Targeting",
    datePublished: "2026-11-16",
    dateModified: "2026-11-26",
    primaryKeyword: "hidden facebook interests",
    related: { label: "Get exclusive MVA leads", href: "/exclusive-mva-leads" },
    faqs: [
      {
        q: "Can law firms use hidden Facebook interests in their ads?",
        a: "Yes. Law firms can use interest targeting like any advertiser, as long as the ads follow their state bar's advertising rules. Hidden interests help personal injury and MVA campaigns reach people who are not yet targeted by every other firm, and a short screening form keeps lead quality high.",
      },
      {
        q: "What are hidden Facebook interests?",
        a: "They are real, relevant interests in Meta's detailed targeting that sit one or two steps away from the obvious ones for your niche, such as publications, tools, job titles and life situations your buyers share. Fewer competitors target them, so they are often less contested.",
      },
      {
        q: "Is Facebook Audience Insights still available?",
        a: "No. Meta retired the standalone Audience Insights tool in 2021 and removed many sensitive detailed targeting options in 2022. Use the Suggestions and Browse features in Ads Manager instead, and confirm every interest still exists before you use it.",
      },
      {
        q: "How do you test Facebook interest stacks?",
        a: "Group interests into a few themed ad sets, run each with the same creative so the audience is the only variable, give each enough budget to exit the learning phase, and judge them on qualified leads and revenue rather than cost per click.",
      },
      {
        q: "Does Advantage+ audience ignore my interests?",
        a: "Meta treats your interests as suggestions when Advantage+ audience is on and may show ads beyond them. For a clean read on an interest stack, compare it against a test with that option turned off.",
      },
    ],
    body: [
      {
        type: "p",
        text: "Most advertisers in a niche open Ads Manager, type the same obvious keyword into detailed targeting and pick the same handful of interests from the top of the list. That is why those audiences get expensive: everyone in the category is bidding on them. \"Hidden\" Facebook interests are simply the relevant interests that sit one or two steps away from the obvious ones, where fewer competitors are looking.",
      },
      {
        type: "p",
        text: "This guide walks through the workflow our team uses to find them, filter out the irrelevant ones and test them properly. It's the written companion to our [exclusive MVA leads](/exclusive-mva-leads) campaigns, which use the same process for personal injury cases.",
      },
      { type: "h2", text: "What counts as a hidden Facebook interest?" },
      {
        type: "p",
        text: "Meta does not publish a list of \"hidden\" interests. The term describes interests that are real, still available in detailed targeting, and relevant to your buyer, but that rarely show up when you search for your niche's main keyword. They usually fall into a few groups:",
      },
      {
        type: "ul",
        items: [
          "Publications, podcasts, creators and communities your buyers follow.",
          "Tools, software and brands your buyers use in their work or daily life.",
          "Job titles, industries and employers that line up with your customer profile.",
          "Life situations and adjacent hobbies that correlate with the need you solve.",
        ],
      },
      {
        type: "callout",
        title: "A note on what's no longer available",
        text: "Meta retired the standalone Audience Insights tool in 2021 and removed many sensitive detailed targeting options (for example, ones related to health, religion and political beliefs) in 2022. Targeting options also change over time, so treat any \"interest list\" you download as a starting point and confirm every interest still exists in Ads Manager.",
      },
      { type: "h2", text: "Step 1: Start from your buyer, not from your keyword" },
      {
        type: "p",
        text: "Before opening Ads Manager, write down who actually buys from you. What do they read, which brands and tools do they use, what jobs do they do, and what was happening in their life right before they needed you? Twenty minutes with your CRM, sales-call notes and best customers' public profiles gives you far better seed ideas than the search box does.",
      },
      { type: "h2", text: "Step 2: Mine Ads Manager's own suggestions" },
      {
        type: "ol",
        items: [
          "In an ad set, open Detailed targeting and type one seed idea from your list.",
          "Add a relevant interest, then open the Suggestions tab. Meta shows related interests based on what you've already added.",
          "Follow the chain: add a good suggestion, check the new suggestions it unlocks, and note anything that fits your buyer.",
          "Use Browse to explore the category tree around each interest. Related options are often grouped next to each other.",
          "Repeat for every seed on your list, and keep a spreadsheet of every interest with its estimated audience size.",
        ],
      },
      {
        type: "p",
        text: "Several third-party \"interest explorer\" tools speed this up by querying Meta's Marketing API for interest suggestions in bulk. They surface the same interests Meta makes available, just faster, so they're useful for volume but don't unlock anything secret.",
      },
      { type: "h2", text: "Step 3: Filter ruthlessly for relevance" },
      {
        type: "p",
        text: "A long list is easy; a useful list takes judgement. For each interest, ask whether someone with that interest is meaningfully more likely to need your offer than the average person. Remove anything ambiguous: interests that share a name with something unrelated, very broad entertainment categories, and anything that only loosely connects to your buyer. Interests with a tiny estimated audience are also hard to spend on, so group them rather than testing them alone.",
      },
      { type: "h2", text: "Step 4: Build themed interest stacks" },
      {
        type: "p",
        text: "Instead of one giant ad set with fifty interests, group interests into a few themes, for example \"industry publications\", \"tools they use\" and \"life situation\". Each theme becomes its own ad set. That way, when one performs, you know why, and you can expand that theme rather than guessing.",
      },
      {
        type: "ul",
        items: [
          "Keep each stack focused on one idea so results are readable.",
          "Exclude existing customers and recent leads so you're paying for new people.",
          "Watch audience overlap between stacks; heavy overlap makes the ad sets compete with each other.",
          "If you use Advantage+ audience, remember Meta treats your interests as suggestions and may go beyond them, so compare against a test with that option off when you need a clean read.",
        ],
      },
      { type: "h2", text: "Step 5: Test with the same creative and judge on lead quality" },
      {
        type: "p",
        text: "Run every stack with the same ads, so the only variable is the audience. Give each one enough budget to exit the learning phase before you decide. Then judge on what matters to the business, not just cost per click: cost per qualified lead, booked calls and closed revenue. A cheap audience that produces unqualified leads is not a win.",
      },
      { type: "h2", text: "Step 6: Expand winners and refresh the list" },
      {
        type: "p",
        text: "When a stack works, go back to Step 2 with its best interests as new seeds; the suggestions they unlock are often just as strong. Revisit your list every month or two, because Meta adds, merges and removes options, and competitors eventually find the same pockets you did.",
      },
      { type: "h2", text: "Example: personal injury campaigns" },
      {
        type: "p",
        text: "Personal injury is a crowded category on Meta, and most firms and agencies target the same legal and insurance interests. Our MVA campaigns apply the workflow above to accident case types, such as car, motorcycle, 18-wheeler and rideshare accidents, to find adjacent audiences that are more specific and less contested. If you work in that space, our [personal injury lead generation](/personal-injury-lead-generation) page explains how we run those campaigns for firms. Always check your state bar's attorney-advertising rules before launching. For car crashes specifically, see our [car accident leads](/car-accident-leads) page.",
      },
      { type: "h2", text: "Key takeaways" },
      {
        type: "ul",
        items: [
          "Hidden interests are relevant interests one or two steps away from the obvious ones.",
          "Start from a written buyer profile, then use Ads Manager's Suggestions and Browse to expand it.",
          "Filter for genuine relevance, group interests into themes and test each theme with identical creative.",
          "Judge audiences on qualified leads and revenue, not clicks, and refresh the list regularly.",
        ],
      },
    ],
  },
  {
    slug: "low-ticket-offer-funnel",
    title: "Low-Ticket Offer Funnel: How It Works, With an $847K Example",
    metaTitle: "Low Ticket Offer Funnel: Steps, Pricing, $847K Example",
    description:
      "How a low ticket offer funnel works: the 5 steps from ad to high-ticket backend, how to price the offer, low vs high ticket, and our $847K Meta Ads example.",
    category: "Funnels",
    datePublished: "2026-11-16",
    dateModified: "2026-12-23",
    primaryKeyword: "low ticket offer funnel",
    related: { label: "Read the full $847K case study", href: "/low-ticket-funnel-case-study" },
    faqs: [
      {
        q: "What is a low-ticket offer funnel?",
        a: "A funnel that sells a small, inexpensive product to cold traffic first, then offers order bumps, upsells and a high-ticket backend to the people who buy. The front end turns ad spend into customers; the backend produces most of the profit.",
      },
      {
        q: "What are the steps of a low-ticket funnel?",
        a: "Ad, sales page or VSL, order bump, one-click upsell, and backend follow-up by email, SMS and calls that invites the best buyers to a high-ticket offer.",
      },
      {
        q: "Does a low-ticket funnel need to be profitable on the front end?",
        a: "Not necessarily. A front end that roughly pays back ad spend lets you scale traffic, and a front-end ROAS below break-even can still work if the backend converts.",
      },
      {
        q: "How much should a low-ticket offer cost?",
        a: "Low enough that a stranger buys on impulse after one ad and one sales page, and high enough to cover part of the ad cost. In our $847K case study the front-end offer was $27. Test the price with real traffic rather than guessing.",
      },
      {
        q: "What is the difference between a low ticket and a high ticket funnel?",
        a: "A low ticket funnel sells a small product to cold traffic first and earns most of its profit from upsells and a backend offer. A high ticket funnel sends people straight to an application or sales call for an expensive offer.",
      },
      {
        q: "When is a low-ticket funnel the wrong choice?",
        a: "When you have no natural high-ticket backend, or when buyers need a consultation before they will spend anything. A lead-generation funnel that books calls directly is usually a better fit then.",
      },
    ],
    body: [
      {
        type: "p",
        text: "A low ticket offer funnel sells a small, inexpensive product to cold traffic first, then offers order bumps, upsells and a high-ticket backend to the people who buy. The front end is not built for profit. Its job is to turn ad spend into paying customers as cheaply as possible, so the backend can do the earning.",
      },
      { type: "h2", text: "What is a low-ticket offer?" },
      {
        type: "p",
        text: "A low-ticket offer (sometimes called an LTO or tripwire) is a product priced low enough that a stranger will buy it on impulse after one ad and one sales page. Common formats are short courses, templates, workshops, challenges and mini-trainings. The offer has to deliver real value on its own, because buyers who feel short-changed won't buy anything else.",
      },
      { type: "h2", text: "The structure of a low-ticket offer funnel" },
      {
        type: "ol",
        items: [
          "Ad: a hook-led video or image ad on Meta that speaks to one specific problem.",
          "Sales page or VSL: a short page or video that sells the low-ticket offer. (See our guide to [VSL script structure](/blog/vsl-script-structure), or have our team build one as part of our [done-for-you services](/services).)",
          "Order bump: a small add-on offered on the checkout page with one click.",
          "One-click upsell: a higher-priced, related offer shown right after purchase.",
          "Backend: follow-up by email, SMS and calls that invites the best buyers to a high-ticket program or done-for-you service.",
        ],
      },
      {
        type: "p",
        text: "Each step raises average order value (AOV). When the front end plus bumps and upsells roughly pays back the ad spend, you can scale traffic while the backend produces the profit.",
      },
      { type: "h2", text: "How to build a low-ticket funnel, step by step" },
      {
        type: "ol",
        items: [
          "Pick the backend first: the high-ticket program or service the funnel should feed.",
          "Create a front-end offer that solves one small, urgent part of the same problem.",
          "Write one sales page or VSL for that offer, with a single buy button.",
          "Add an order bump on checkout and one upsell that is the obvious next step.",
          "Set up purchase tracking with the Meta pixel and Conversions API before spending.",
          "Launch a focused set of ad hooks, then scale only what holds its return.",
        ],
      },
      { type: "h2", text: "How to price a low-ticket offer" },
      {
        type: "p",
        text: "Price the offer so a stranger can say yes without a long decision, and so the front end plus bumps and upsells pays back a large part of the ad spend. In our case study the front-end offer was $27, and one-click upsells raised average order value by 64%. Treat any starting price as a test: the cost per purchase and the upsell take rate will tell you whether to move it.",
      },
      { type: "h2", text: "Low ticket funnel vs high ticket funnel" },
      {
        type: "table",
        caption: "Low ticket and high ticket funnels compared",
        head: ["", "Low ticket funnel", "High ticket funnel"],
        rows: [
          ["First step for a cold visitor", "Buy a small product", "Apply or book a call"],
          ["Where the profit comes from", "Upsells and the backend offer", "The main sale"],
          ["Sales calls", "Only for buyers who move to the backend", "Needed for most sales"],
          ["Best fit", "Offers with a natural next step", "Buyers who need a consultation first"],
        ],
      },
      { type: "h2", text: "The numbers to track" },
      {
        type: "ul",
        items: [
          "Cost per purchase on the front-end offer.",
          "Order bump and upsell take rates.",
          "Average order value across the whole checkout flow.",
          "Front-end ROAS: revenue from the funnel divided by ad spend.",
          "Backend conversion: how many buyers book a call or buy the high-ticket offer.",
        ],
      },
      {
        type: "p",
        text: "Accurate tracking matters more than usual here, because you're optimizing for purchases rather than leads. Server-side tracking through Meta's Conversions API (CAPI) sends purchase events from your server, which helps when browser-based tracking misses conversions.",
      },
      { type: "h2", text: "A real example: $847K from a low-ticket funnel" },
      {
        type: "p",
        text: "In one of our client campaigns, a low-ticket funnel generated $847K in revenue from $255K in tracked Meta ad spend, a 3.32x average ROAS, with more than 13,630 offers sold. Here's how it came together over 90 days:",
      },
      {
        type: "ol",
        items: [
          "Days 1 to 15, creative and offer testing: 14 hook variations with a $27 front-end offer established a baseline 2.1x ROAS on cold traffic.",
          "Days 16 to 45, CAPI and funnel optimization: server-side Conversions API tracking and one-click upsells raised average order value by 64%.",
          "Days 46 to 75, audience scaling: daily spend went from $1,500 to $6,000 across untapped interest clusters while holding a 3.32x ROAS.",
          "Days 76 to 90, high-ticket backend: automated CRM SMS follow-ups booked more than 180 qualified high-ticket consultations from front-end buyers.",
        ],
      },
      {
        type: "p",
        text: "The full breakdown, including the playbooks behind each phase, is in the [$847K LTO funnel case study](/low-ticket-funnel-case-study).",
      },
      { type: "h2", text: "Common low-ticket funnel mistakes" },
      {
        type: "ul",
        items: [
          "Judging the front end alone. A front-end ROAS below break-even can still be a great funnel if the backend converts.",
          "Too many creatives with too little budget. Test a focused set of hooks and give each enough spend to produce a signal.",
          "Upsells that don't follow logically from the first purchase. The next offer should be the obvious next step.",
          "No backend follow-up. Buyers are your warmest audience; without email, SMS and calls, most of the funnel's value is lost.",
          "Scaling before tracking is reliable. If purchases aren't reported accurately, Meta optimizes on bad data.",
        ],
      },
      { type: "h2", text: "When a low-ticket funnel is the wrong choice" },
      {
        type: "p",
        text: "If you don't have a natural high-ticket backend, or your buyers need a consultation before they'll spend anything, a lead-generation funnel that books calls directly may be a better fit. That's the model behind our [done-for-you client acquisition system](/services).",
      },
    ],
  },
  {
    slug: "vsl-script-structure",
    title: "VSL Script Structure: An 8-Part Framework for High-Ticket Offers",
    metaTitle: "VSL Script Structure: 8-Part Framework & Template",
    description:
      "The 8-part VSL script structure we use for high-ticket offers, with a fill-in template and tips for shorter VSLs that run as Meta ads.",
    category: "Creative",
    datePublished: "2026-11-16",
    dateModified: "2026-11-18",
    primaryKeyword: "vsl script structure",
    related: { label: "See our creative and VSL services", href: "/services" },
    faqs: [
      {
        q: "What is a VSL?",
        a: "A video sales letter: a sales letter delivered as one continuous video that takes the viewer from interest to taking the next step, such as booking a call.",
      },
      {
        q: "What is the structure of a VSL script?",
        a: "Hook, problem, story and credibility, unique mechanism, proof, offer, risk reversal and call to action.",
      },
      {
        q: "How long should a VSL be?",
        a: "There is no single right length. Higher-priced offers usually need more explanation and proof, so test lengths. A practical approach is a long VSL on the landing page and shorter cut-downs running as ads.",
      },
      {
        q: "Can you use a VSL as a Meta ad?",
        a: "Yes. Cut several hooks, the mechanism and proof sections into short captioned ads, and send viewers to a page that continues the same argument.",
      },
    ],
    body: [
      {
        type: "p",
        text: "A video sales letter (VSL) is a sales letter delivered as a video: one continuous argument that takes a viewer from \"this is interesting\" to \"I want to talk to you\". Most weak VSLs aren't badly filmed; they're badly structured. This is the 8-part structure our team uses as a starting point for high-ticket offers.",
      },
      { type: "h2", text: "The 8-part VSL script structure" },
      { type: "h3", text: "1. Hook" },
      {
        type: "p",
        text: "The first seconds decide whether anyone watches. Call out who the video is for and the specific outcome or problem it addresses. A good hook is specific enough that the right viewer feels singled out and the wrong viewer leaves.",
      },
      { type: "h3", text: "2. Problem" },
      {
        type: "p",
        text: "Describe the problem the way your buyer would describe it, including what they've already tried. If they recognize their own situation, they'll trust that you understand the solution.",
      },
      { type: "h3", text: "3. Story and credibility" },
      {
        type: "p",
        text: "Explain briefly why you're worth listening to: your experience, how you discovered the approach and who you've helped. Keep it short and relevant to the viewer's problem.",
      },
      { type: "h3", text: "4. Unique mechanism" },
      {
        type: "p",
        text: "Name and explain the approach that makes your solution different. This answers \"why will this work when other things didn't?\" and stops the viewer comparing you only on price.",
      },
      { type: "h3", text: "5. Proof" },
      {
        type: "p",
        text: "Show evidence that the mechanism works: case studies, client results, screenshots and testimonials. Use only real, verifiable results, and include context so the numbers mean something.",
      },
      { type: "h3", text: "6. Offer" },
      {
        type: "p",
        text: "Spell out exactly what the viewer gets, how it works and what happens after they take the next step. Clarity sells better than hype.",
      },
      { type: "h3", text: "7. Risk reversal" },
      {
        type: "p",
        text: "Address the biggest reason someone would hesitate. That might be a guarantee, a trial or simply a clear explanation of what happens if it isn't a fit. Only promise what you'll put in writing.",
      },
      { type: "h3", text: "8. Call to action" },
      {
        type: "p",
        text: "Tell the viewer exactly what to do next, usually booking a call or applying, and why now is a good time. Any urgency should be real, such as limited onboarding capacity.",
      },
      { type: "h2", text: "Fill-in VSL script template" },
      {
        type: "ol",
        items: [
          "Hook: \"If you're a [who] trying to [outcome] without [pain], watch this.\"",
          "Problem: \"Most [who] try [common approach], but [why it fails].\"",
          "Credibility: \"We've spent [time] doing [relevant work] for [type of client].\"",
          "Mechanism: \"Instead of [old way], we use [named approach], which [how it works].\"",
          "Proof: \"[Client] used this to [specific, verifiable result].\"",
          "Offer: \"Here's exactly what we do: [deliverables and process].\"",
          "Risk reversal: \"If [condition], then [what you commit to].\"",
          "CTA: \"Click below to [next step]. On the call we'll [what they get].\"",
        ],
      },
      { type: "h2", text: "How long should a VSL be?" },
      {
        type: "p",
        text: "There's no single right length; it depends on price and how much the viewer needs to understand before acting. Higher-priced offers usually need more explanation and proof. Test lengths rather than following a rule. A practical approach is to keep the long VSL on the landing page and cut shorter versions of the hook, mechanism and proof sections to run as Meta ads that send viewers there.",
      },
      { type: "h2", text: "Turning a VSL into Meta ads" },
      {
        type: "ul",
        items: [
          "Cut several hooks from the same VSL and test them as separate ads.",
          "Add captions; many people watch with the sound off.",
          "Keep claims consistent with what the landing page and offer actually deliver.",
          "Send viewers to a page that continues the same argument instead of starting over.",
        ],
      },
      {
        type: "p",
        text: "VSL scripting, ad creative and landing pages are all part of our [done-for-you services](/services). For an example of a VSL-led funnel at scale, see the [$847K low-ticket funnel case study](/low-ticket-funnel-case-study), and for the funnel side, our guide to the [low-ticket offer funnel](/blog/low-ticket-offer-funnel).",
      },
    ],
  },
  {
    slug: "how-much-do-mva-leads-cost",
    title: "How Much Do MVA Leads Cost? Pricing Models and Real Campaign Numbers",
    metaTitle: "How Much Do MVA Leads Cost? Pricing & Real Numbers",
    description:
      "How much MVA leads cost under each pricing model, what drives the price, our published cost per lead, and how to find your cost per signed case.",
    category: "Legal Marketing",
    datePublished: "2026-11-23",
    dateModified: "2026-11-30",
    primaryKeyword: "how much do mva leads cost",
    related: { label: "Get exclusive MVA leads", href: "/exclusive-mva-leads" },
    faqs: [
      {
        q: "How much do MVA leads cost?",
        a: "It depends on the pricing model, the state, the case type and how exclusive and verified the lead is. In our own published Meta ads campaigns, MVA and personal injury leads cost $17.13 to $26.93 each. The number that matters more is what each signed case costs your firm.",
      },
      {
        q: "Are cheaper MVA leads worse?",
        a: "Not always, but very cheap leads are often shared with several firms or loosely screened, which lowers the share that sign. A lead that costs half as much and signs a third as often is the more expensive one. Compare offers on cost per signed case, not on price per lead.",
      },
      {
        q: "How do I calculate cost per signed case?",
        a: "Divide what you spend on leads by the number of cases you sign from them. For example, 50 leads at $100 each that produce 3.5 signed cases cost about $1,429 per case. Those are example numbers. Use your own figures in our cost per signed case calculator.",
      },
      {
        q: "Is it cheaper to generate MVA leads yourself?",
        a: "Running ads in your own account means you pay the ad platform directly and own the leads and the data. It takes setup, creative, screening and fast follow-up to work, so many firms use an agency to build and run it. Whether it is cheaper depends on your sign rate.",
      },
      {
        q: "Why do MVA lead prices vary so much?",
        a: "Because the same word covers different products. A shared lead with only a name and number, an exclusive lead screened for injury and fault, and a lead from your own campaign are priced differently. Market, case type and delivery speed also change what a lead is worth to a firm.",
      },
    ],
    body: [
      { type: "h2", text: "How much do MVA leads cost?" },
      { type: "p", text: "There is no single market price for MVA leads. The cost depends on the pricing model, your state, the case type and whether the lead is exclusive and screened. In our own published Meta ads campaigns, MVA and personal injury leads cost $17.13 to $26.93 each. If you want leads generated for your firm, see our [exclusive MVA leads](/exclusive-mva-leads) service." },
      { type: "p", text: "MVA leads are inquiries from people injured in a motor vehicle accident who want to speak to a lawyer. What you pay for them depends less on a single market price and more on how they are generated, who else receives them and how well they are qualified." },
      { type: "h2", text: "The four ways firms pay for MVA leads" },
      { type: "ol", items: ["Shared pay-per-lead: you pay per lead, and the same person may be sold to several firms.", "Exclusive pay-per-lead: the vendor sells each lead to one firm only, usually at a higher price.", "Pay per signed case or retainer: you only pay when the client signs, at a much higher price per case.", "Generating your own: you run ads in your own account, pay the platform directly and own every lead and the data."] },
      { type: "h2", text: "What drives the price of an MVA lead" },
      { type: "ul", items: ["State and city: competitive legal markets cost more to advertise in.", "Case type: car, truck, motorcycle and rideshare cases are priced differently.", "Exclusivity: a lead no other firm is calling is worth more than a shared one.", "Qualification: leads screened for injury, fault and representation cost more but sign more often.", "Speed of follow-up: a lead called within minutes is worth more than one called the next day."] },
      { type: "h2", text: "Our published Meta Ads numbers" },
      { type: "p", text: "These come from client dashboards we have published, each with a date and screenshot on our [results page](/work):" },
      {
        type: "table",
        caption: "Published MVA and personal injury campaign lead costs",
        head: ["Campaign", "Leads", "Cost per lead", "Ad spend", "Dates"],
        rows: [
          ["MVA campaign", "76 in 5 days", "$17.13", "$1,301.63", "Jul 27 to Jul 31, 2026"],
          ["MVA campaigns (5)", "203 in 21 days", "$18.69", "$3,793.86", "Jul 1 to Jul 21, 2026"],
          ["Texas personal injury firm", "530 in 7 days", "$26.93", "$14,270", "Jun 1 to Jun 7, 2026"],
        ],
      },
      { type: "callout", title: "Past results, not a quote", text: "These are lead costs from specific campaigns in specific markets. Your cost will depend on your state, case types, offer and how fast your intake team follows up." },
      { type: "h2", text: "Why cost per signed case matters more than cost per lead" },
      { type: "p", text: "A cheap lead that never signs is expensive. Divide your total lead spend by the cases you actually sign. As an example, 50 leads at $100 each with a 7% sign rate produce 3.5 cases, about $1,429 per signed case. If exclusive leads called instantly signed at 12% instead, the same spend would cost about $833 per case. You can try your own numbers with our [cost per signed case calculator](/cost-per-signed-case-calculator)." },
      { type: "h2", text: "Questions to ask before you buy MVA leads" },
      { type: "ul", items: ["Is each lead sold to my firm only, or to several firms?", "How is each lead verified, and what questions does the form ask?", "How fast is the lead delivered, and in what format?", "Do I own the data and the ads if I stop?", "Can you show results with dates and dashboards, not just testimonials?"] },
      { type: "h2", text: "Key takeaways" },
      { type: "ul", items: ["MVA lead prices depend on the model, market, case type, exclusivity and qualification.", "Our published Meta Ads campaigns ran at $17.13 to $26.93 per lead.", "Judge every source on cost per signed case, not price per lead.", "Exclusive, qualified leads that your team calls within minutes usually sign at a higher rate. For car crash campaigns specifically, see [car accident leads](/car-accident-leads)."] },
    ],
  },
  {
    slug: "how-to-get-workers-comp-leads",
    title: "How to Get Workers' Comp Leads: A Practical Guide for Attorneys",
    metaTitle: "How to Get Workers' Comp Leads: Guide for Attorneys",
    description:
      "How attorneys find and generate workers' compensation leads: the 4 sources compared, reaching injured workers with Meta Ads, screening questions and mistakes.",
    category: "Legal Marketing",
    datePublished: "2026-11-23",
    dateModified: "2027-01-02",
    primaryKeyword: "how to get workers comp leads",
    related: { label: "Get workers comp leads", href: "/workers-comp-leads" },
    faqs: [
      {
        q: "How do attorneys get workers' comp leads?",
        a: "Through referrals, search, social ads and lead vendors. Social ads let a firm reach workers in high-injury jobs before they search, and a short form screens for a work injury, reporting, claim status and representation before intake calls.",
      },
      {
        q: "How do you generate workers' compensation leads for attorneys?",
        a: "Run ads to workers in the jobs and industries where injuries are common, in the areas your firm serves. Send clicks to a short form that asks whether they were hurt at work, reported it, had a claim denied or delayed and already have a lawyer, then reply within seconds and call within minutes.",
      },
      {
        q: "Can you buy workers' comp case leads?",
        a: "Yes, from lead sellers, but ask whether each lead is exclusive or shared, how it was generated, which screening questions were answered and how old it is. Shared leads go to several firms. Building your own campaign keeps every lead exclusive to your firm.",
      },
      {
        q: "Can you target injured workers on Facebook?",
        a: "Meta removed many sensitive targeting options, including health-related ones, so you cannot target people by injury. Instead, campaigns reach workers by job, industry and location, and the ad and form do the qualifying.",
      },
      {
        q: "What questions should a workers' comp lead form ask?",
        a: "Whether the injury happened at work, whether it was reported to the employer, the status of the claim, whether the person is getting treatment and whether they already have a lawyer.",
      },
      {
        q: "Are workers' comp ads subject to bar rules?",
        a: "Yes. Attorney advertising is regulated by each state bar, so every ad and landing page should be reviewed against your state's rules before launch.",
      },
    ],
    body: [
      { type: "p", text: "Workers' compensation cases come from people who were hurt on the job and are now dealing with an employer's insurer. Many only look for a lawyer after a claim is denied, delayed or cut off. This guide covers where those leads come from and how to generate them yourself. If you would rather have them generated for your firm, see our [workers comp leads](/workers-comp-leads) service." },
      { type: "h2", text: "Where workers' comp leads come from" },
      { type: "ul", items: ["Referrals from past clients, doctors and other attorneys.", "Search: people searching for a workers' comp lawyer after a problem with their claim.", "Social ads: reaching workers in high-injury jobs before they search.", "Lead vendors: buying leads, often shared with other firms."] },
      {
        type: "table",
        caption: "Workers' comp lead sources compared",
        head: ["Source", "How it works", "Exclusive to your firm?", "How fast it scales"],
        rows: [
          ["Referrals", "Past clients, doctors and other attorneys send cases", "Yes", "Slow, depends on your network"],
          ["Search (SEO and Google Ads)", "Workers find you when they search after a claim problem", "Yes", "SEO is slow; search ads are fast but competitive"],
          ["Social ads (Meta)", "Ads reach workers in high-injury jobs, a form screens the claim", "Yes, when run in your own ad account", "Fast once the campaign is set up"],
          ["Lead vendors", "You buy leads someone else generated", "Often shared with other firms", "Fast, but quality varies by vendor"],
        ],
      },
      { type: "h2", text: "Reaching injured workers with Meta Ads" },
      { type: "p", text: "You cannot target people by injury or medical condition on Meta, and you should not try. Instead, campaigns reach workers by the jobs and industries where injuries are common, such as construction, warehouses, delivery and healthcare, in the areas you practice. The ad speaks to a situation the worker recognizes, and the form confirms whether they actually have a claim." },
      { type: "h2", text: "The questions that qualify a workers' comp lead" },
      { type: "ol", items: ["Were you injured while working?", "Have you reported the injury to your employer?", "Has your claim been denied, delayed or reduced?", "Are you receiving medical treatment?", "Do you already have a lawyer?"] },
      { type: "p", text: "Short, specific questions keep form completion high while filtering out people your intake team cannot help." },
      { type: "h2", text: "Should you buy workers' comp case leads?" },
      { type: "p", text: "You can buy workers' comp case leads from lead sellers, but check what you are paying for. Shared leads are sold to several firms, so the injured worker may already be talking to another lawyer by the time you call. Exclusive leads go to one firm only." },
      { type: "ul", items: ["How was the lead generated, and what did the ad say?", "Is the lead exclusive to your firm, or shared?", "Which screening questions did the worker answer?", "Which state was the injury in?", "How old is the lead when you receive it?"] },
      { type: "p", text: "The other route is to build your own campaign in your firm's ad account, so every lead is exclusive and you own the data. See our [workers comp leads](/workers-comp-leads) service for how we set that up." },
      { type: "h2", text: "Follow-up and tracking" },
      { type: "p", text: "Injured workers often contact more than one firm. An instant text and email, and a call within minutes, make a large difference. Track every lead from first contact to signed case, so budget moves toward the audiences and ads that produce cases, not just form fills." },
      { type: "h2", text: "Common mistakes" },
      { type: "ul", items: ["Running one generic ad for every industry instead of separate campaigns.", "Forms with no qualifying questions, which flood intake with unusable leads.", "Slow follow-up, so the worker signs with the firm that called first.", "Judging campaigns on cost per lead instead of cost per signed case.", "Skipping the state bar review of ads and landing pages."] },
      { type: "h2", text: "Key takeaways" },
      { type: "ul", items: ["Reach workers by job, industry and location, and let the form qualify the claim.", "Ask about the work injury, reporting, claim status, treatment and representation.", "Follow up within minutes and track every lead to a signed case.", "See how we run these campaigns on our [workers comp leads](/workers-comp-leads) page, and our approach to [mass tort leads](/mass-tort-leads)."] },
    ],
  },
  {
    slug: "how-to-choose-a-legal-lead-generation-company",
    title: "How to Choose a Legal Lead Generation Company: 8 Criteria",
    metaTitle: "How to Choose a Legal Lead Generation Company",
    description:
      "8 criteria for choosing a legal lead generation company, a comparison of the 4 lead source types, the red flags to avoid and the questions to ask a vendor.",
    category: "Legal Marketing",
    datePublished: "2026-11-24",
    dateModified: "2026-11-29",
    primaryKeyword: "best personal injury lead generation companies",
    related: { label: "See our personal injury lead generation", href: "/personal-injury-lead-generation" },
    faqs: [
      {
        q: "What is the best legal lead generation company?",
        a: "There is no single best company for every firm. The right one sells leads to your firm only, screens every lead, delivers in real time, lets you own the data, reports cost per signed case and publishes dated results.",
      },
      {
        q: "Are exclusive legal leads worth the higher price?",
        a: "Usually, if your intake team calls fast. Exclusive leads are not being called by other firms at the same time, so contact and sign rates tend to be higher. Compare sources on cost per signed case, not price per lead.",
      },
      {
        q: "Should a law firm buy leads or run its own ads?",
        a: "Buying leads is faster to start, but the vendor owns the source and the data. Running ads in your own account takes setup and fast follow-up, but every lead is yours and your cost per case can improve over time.",
      },
      {
        q: "What questions should I ask a legal lead vendor?",
        a: "Ask whether leads are exclusive, how they are screened and verified, how fast they are delivered, who owns the data and the ads, how ads follow state bar rules and whether they can show dated results with dashboards.",
      },
      {
        q: "How do I compare the cost of legal lead sources?",
        a: "Divide what you spend on each source by the number of cases it produces. Cost per signed case shows the real cost, because cheap leads that never sign are expensive.",
      },
    ],
    body: [
      { type: "h2", text: "How do you choose a legal lead generation company?" },
      { type: "p", text: "Choose a company that sells each lead to your firm only, screens every lead before intake, delivers leads in real time, lets you own the ads and data, follows your state bar's advertising rules, reports cost per signed case and can show dated results. Judge every option on cost per signed case, not price per lead." },
      { type: "h2", text: "The 4 types of legal lead sources" },
      { type: "p", text: "Before comparing companies, know which model each one uses. The model decides who else gets the lead and who owns the source." },
      {
        type: "table",
        caption: "Legal lead sources compared",
        head: ["Source", "Exclusive to your firm?", "Who owns the ads and data?", "How you pay"],
        rows: [
          ["Shared lead vendor", "No, often sold to several firms", "The vendor", "Per lead"],
          ["Exclusive lead vendor", "Yes", "The vendor", "Per lead, usually higher"],
          ["Pay per signed case", "Usually", "The vendor", "Per signed case or retainer"],
          ["Ads in your own account (in-house or agency)", "Yes", "Your firm", "Ad spend to the platform, plus a fee if you use an agency"],
        ],
      },
      { type: "h2", text: "8 criteria for choosing a legal lead generation company" },
      {
        type: "ol",
        items: [
          "Exclusivity: each lead goes to your firm only and is never resold.",
          "Screening: every lead answers questions on incident date, injuries, treatment, fault and representation before it reaches intake.",
          "Verification: phone numbers are verified, for example with a one-time code.",
          "Speed: leads arrive in real time, with an automatic text to the claimant within minutes.",
          "Ownership: you own the ad account, creatives, forms and lead data if you stop.",
          "Compliance: ads and landing pages are reviewed against your state bar's advertising rules before launch.",
          "Reporting: you see cost per lead and cost per signed case, by case type.",
          "Proof: the company publishes results with dates and dashboards, not only testimonials.",
        ],
      },
      { type: "h2", text: "One campaign per case type" },
      { type: "p", text: "Car accidents, mass torts and workplace injuries need different ads and different screening questions. Ask whether the company runs a separate campaign for each case type, such as [exclusive MVA leads](/exclusive-mva-leads), [mass tort leads](/mass-tort-leads) and [workers comp leads](/workers-comp-leads). For workplace injuries, our guide on [how to get workers' comp leads](/blog/how-to-get-workers-comp-leads) lists the screening questions to ask." },
      { type: "h2", text: "Red flags" },
      { type: "ul", items: ["No answer on whether leads are shared.", "No screening questions on the form.", "Results with no dates or dashboards.", "You cannot keep the data or the ads if you leave.", "No review of ads against state bar rules."] },
      { type: "callout", title: "Our published numbers", text: "Our own Meta Ads campaigns for law firms produced 530 leads in 7 days for a Texas personal injury firm and two accident campaigns at under $19 per lead, each shown with a dated dashboard on our [results page](/work)." },
      { type: "h2", text: "Key takeaways" },
      { type: "ul", items: ["Know the model first: shared, exclusive, pay per case or your own ads.", "Use the 8 criteria: exclusivity, screening, verification, speed, ownership, compliance, reporting and proof.", "Compare every source on cost per signed case. See [how much MVA leads cost](/blog/how-much-do-mva-leads-cost).", "See how we run [personal injury lead generation](/personal-injury-lead-generation) and [Facebook ads for lawyers](/facebook-ads-for-lawyers)."] },
    ],
  },
  {
    slug: "how-much-do-personal-injury-leads-cost",
    title: "How Much Do Personal Injury Leads Cost? Pricing Models Compared",
    metaTitle: "How Much Do Personal Injury Leads Cost?",
    description:
      "What personal injury leads cost under each pricing model, our published cost per lead, and how to work out cost per signed case for your firm.",
    category: "Legal Marketing",
    datePublished: "2026-11-25",
    dateModified: "2026-11-25",
    primaryKeyword: "how much do personal injury leads cost",
    related: { label: "See personal injury lead generation", href: "/personal-injury-lead-generation" },
    faqs: [
      {
        q: "How much do personal injury leads cost?",
        a: "It depends on the pricing model, state, case type and how exclusive and screened the lead is. In our own published Meta ads campaigns, personal injury and MVA leads cost $17.13 to $26.93 each. Cost per signed case is the number to compare.",
      },
      {
        q: "Why do personal injury lead prices vary so much?",
        a: "Prices change with the state and city, the case type, whether the lead is shared or exclusive, how well it is screened and how it is delivered. A cheap shared lead and an exclusive screened lead are different products.",
      },
      {
        q: "Is it cheaper to pay per signed case?",
        a: "You pay nothing for leads that do not sign, but the price per signed case is usually much higher than paying per lead or running your own ads. It suits firms that want no upfront risk.",
      },
      {
        q: "How do I calculate my cost per signed case?",
        a: "Add up everything you spend on a lead source in a period and divide it by the number of cases you signed from that source in the same period.",
      },
      {
        q: "What lowers the cost of personal injury leads?",
        a: "Exclusive leads, good screening questions, fast follow-up and one campaign per case type. These raise your sign rate, which lowers your cost per signed case even if the price per lead stays the same.",
      },
    ],
    body: [
      { type: "h2", text: "How much do personal injury leads cost?" },
      { type: "p", text: "There is no single market price. What you pay depends on the pricing model, your state, the case type and whether the lead is exclusive and screened. In our own published Meta ads campaigns, personal injury and MVA leads cost $17.13 to $26.93 each. The number that matters more is your cost per signed case." },
      { type: "h2", text: "Our published cost per lead" },
      { type: "p", text: "These figures come from client dashboards we have published, each with a date and a screenshot on our [results page](/work)." },
      {
        type: "table",
        caption: "Published personal injury and MVA campaign costs",
        head: ["Campaign", "Leads", "Cost per lead", "Ad spend", "Dates"],
        rows: [
          ["Texas personal injury firm", "530 in 7 days", "$26.93", "$14,270", "Jun 1 to Jun 7, 2026"],
          ["MVA campaign", "76 in 5 days", "$17.13", "$1,301.63", "Jul 27 to Jul 31, 2026"],
          ["MVA campaigns (5)", "203 in 21 days", "$18.69", "$3,793.86", "Jul 1 to Jul 21, 2026"],
        ],
      },
      { type: "callout", title: "Past results, not a quote", text: "These costs come from specific campaigns in specific markets. Your cost per lead will depend on your state, case types, offer and how fast your intake team follows up." },
      { type: "h2", text: "The 4 ways to pay for personal injury leads" },
      {
        type: "table",
        caption: "Personal injury lead pricing models",
        head: ["Model", "How you pay", "Shared with other firms?", "Who owns the source"],
        rows: [
          ["Shared leads", "Per lead", "Often", "The vendor"],
          ["Exclusive vendor leads", "Per lead, usually higher", "No", "The vendor"],
          ["Pay per signed case", "Per signed case or retainer", "Usually not", "The provider"],
          ["Your own campaigns", "Ad spend to the platform, plus a fee if you use an agency", "Never", "Your firm"],
        ],
      },
      { type: "h2", text: "What drives the price of a personal injury lead" },
      { type: "ul", items: ["Market: competitive states and cities cost more to advertise in.", "Case type: truck, motorcycle, workplace and product cases are priced differently from car accidents.", "Exclusivity: a lead no other firm is calling is worth more.", "Screening: leads checked for injury, treatment, fault and representation cost more but sign more often.", "Delivery speed: a lead delivered in real time is worth more than one delivered tomorrow."] },
      { type: "h2", text: "How to calculate cost per signed case" },
      { type: "ol", items: ["Add up everything you spent on one lead source in a period, including fees.", "Count the cases you signed from that source in the same period.", "Divide spend by signed cases.", "Repeat for each source and compare them side by side."] },
      { type: "p", text: "As an example with made-up numbers: if you spend $5,000 on a source and sign 4 cases from it, your cost per signed case is $1,250. A cheaper source that signs only 1 case for $3,000 costs $3,000 per signed case. Use your own numbers." },
      { type: "h2", text: "How to lower your cost per signed case" },
      { type: "ul", items: ["Use exclusive leads, so your team is not racing other firms.", "Ask screening questions before the call.", "Respond within minutes with an instant text and a call. See [legal intake](/legal-intake).", "Run one campaign per case type, so every lead matches what your firm takes."] },
      { type: "h2", text: "Key takeaways" },
      { type: "ul", items: ["Personal injury lead prices depend on the model, market, case type, exclusivity and screening.", "Our published Meta ads campaigns ran at $17.13 to $26.93 per lead.", "Compare every source on cost per signed case.", "See how we run [personal injury lead generation](/personal-injury-lead-generation), or compare [personal injury lead generation companies](/best-personal-injury-lead-generation-companies)."] },
    ],
  },
  {
    slug: "can-lawyers-advertise-on-facebook",
    title: "Can Lawyers Advertise on Facebook? Rules in 4 States Explained",
    metaTitle: "Can Lawyers Advertise on Facebook? State Rules",
    description:
      "Yes, lawyers can advertise on Facebook. See what Florida, California, Illinois and Pennsylvania require in an attorney ad, with links to official rules.",
    category: "Legal Marketing",
    datePublished: "2026-11-29",
    dateModified: "2026-11-29",
    primaryKeyword: "can lawyers advertise on facebook",
    related: { label: "See Facebook ads for lawyers", href: "/facebook-ads-for-lawyers" },
    faqs: [
      {
        q: "Can lawyers advertise on Facebook?",
        a: "Yes. Lawyers and law firms in the United States can advertise on Facebook and Instagram. Each state bar sets its own attorney advertising rules, so what an ad must include and how prospects may be contacted differs by state.",
      },
      {
        q: "Do attorney Facebook ads need a disclaimer?",
        a: "It depends on the state and on what the ad says. Florida requires a disclaimer with testimonials and the word advertisement at the start of targeted social ads. Other states say a disclaimer may keep past results from being misleading.",
      },
      {
        q: "Can lawyers use client testimonials in Facebook ads?",
        a: "Often yes, with conditions. Florida restricts testimonials and requires a disclaimer. Pennsylvania requires paid endorsements to be disclosed and bans celebrity endorsements. California and Illinois warn that testimonials can mislead if they create unjustified expectations.",
      },
      {
        q: "Do law firm Facebook ads have to be approved by the state bar?",
        a: "In most states, no. Florida is an exception: many television, radio, print and internet ads must be filed with The Florida Bar for review at least 20 days before first use, although law firm websites are exempt.",
      },
      {
        q: "Can a lawyer message accident victims on Facebook?",
        a: "Direct solicitation is restricted in every state covered here. Rules generally bar live or real-time solicitation for profit, and Florida bars direct solicitation about an accident for 30 days. General ads that people respond to themselves are treated differently.",
      },
    ],
    body: [
      { type: "h2", text: "Can lawyers advertise on Facebook?" },
      { type: "p", text: "Yes. Lawyers and law firms in the United States can advertise on Facebook and Instagram. The catch is that attorney advertising is regulated by each state bar, so the rules on what an ad must say, what it may claim and how you may contact prospects change from state to state. This guide summarizes four states from their official rules. It is not legal advice, and your firm should check its own ads against the full rules." },
      { type: "h2", text: "What every state has in common" },
      { type: "ul", items: ["No false or misleading statements about the lawyer or the service.", "No promises or guarantees about the outcome of a case.", "Care with past results and testimonials, which can create unjustified expectations.", "Limits on direct, live solicitation of people who need a lawyer.", "A named lawyer or law firm that is responsible for the ad."] },
      { type: "h2", text: "The rules in 4 states at a glance" },
      {
        type: "table",
        caption: "Attorney Facebook advertising rules in four states",
        head: ["State", "Must the ad name a responsible lawyer or firm?", "Filing with the bar?", "Label on targeted solicitations"],
        rows: [
          ["Florida", "Yes, plus the city, town or county of an office", "Yes, many ads at least 20 days before first use (websites exempt)", "The word advertisement, first in targeted social ads and texts"],
          ["California", "Yes, name and address", "None in Rules 7.1 to 7.5", "Advertisement, or similar words"],
          ["Illinois", "Yes, name and office address", "None in Rules 7.1 to 7.3", "Advertising Material"],
          ["Pennsylvania", "Yes, plus the city or town of the office", "None in Rules 7.1 to 7.3", "No label stated in Rules 7.1 to 7.3"],
        ],
      },
      { type: "h2", text: "Florida" },
      { type: "p", text: "Florida's rules are Rules 4-7.11 to 4-7.22 of the Rules Regulating The Florida Bar. Television, radio, print and internet ads, other than law firm websites, generally must be filed for review at least 20 days before first use. Ads may not predict or guarantee results, testimonials need a disclaimer that prospective clients may not receive the same or similar results, and a targeted social media ad must begin with the word advertisement. Direct solicitations about an accident may not be sent until 30 days have passed. Source: [The Florida Bar advertising guidance](https://www.floridabar.org/ethics/etad/). See our [Florida law firm marketing](/law-firm-marketing/florida) page." },
      { type: "h2", text: "California" },
      { type: "p", text: "California's Rule 7.1 bars false or misleading communications, and its comments say an express guarantee of a result is misleading. Rule 7.2 requires every ad to include the name and address of at least one responsible lawyer or law firm. Rule 7.3 requires targeted written or electronic solicitations to carry the word Advertisement or similar words, and limits live solicitation. Source: [California Rules of Professional Conduct, Chapter 7](https://www.calbar.ca.gov/sites/default/files/portals/0/documents/rules/Rules-of-Professional-Conduct-7.pdf). See [law firm marketing in Los Angeles](/law-firm-marketing/los-angeles-ca)." },
      { type: "h2", text: "Illinois" },
      { type: "p", text: "Illinois Rule 7.1 bars false or misleading communications, including leaving out a fact needed to keep a statement from misleading. Rule 7.2 requires the name and office address of a responsible lawyer or firm, and since July 1, 2025 it also covers payments to lead generators. Rule 7.3 requires targeted solicitations to say Advertising Material. Source: [Illinois Supreme Court Rules, Article VIII](https://www.illinoiscourts.gov/rules/supreme-court-rules?a=viii). See [law firm marketing in Chicago](/law-firm-marketing/chicago-il)." },
      { type: "h2", text: "Pennsylvania" },
      { type: "p", text: "Pennsylvania's Rule 7.2 is detailed about content. Paid endorsements must be disclosed, celebrity endorsements are not allowed, dramatizations must be labeled, and an ad must disclose the city or town of the office where the lawyers principally practice. A no fee unless we win claim must say the client will be liable for certain expenses, if that is the case. Rule 7.3 treats text messages as live person-to-person contact. Source: [Pennsylvania Rules of Professional Conduct](https://www.padisciplinaryboard.org/for-attorneys/rules/rule/3/the-rules-of-professional-conduct). See [law firm marketing in Philadelphia](/law-firm-marketing/philadelphia-pa)." },
      { type: "h2", text: "A checklist before you launch a law firm Facebook ad" },
      { type: "ol", items: ["Read your state bar's current advertising rules.", "Put the responsible lawyer or firm, and the office location if required, in the ad.", "Remove any promise or prediction about results.", "Add disclaimers to past results and testimonials where needed.", "Check whether your state requires filing or a label.", "Only text or message people who asked to be contacted.", "Have a lawyer at your firm approve the final ad and landing page."] },
      { type: "callout", title: "Other states", text: "This guide covers four states we have read from the official source. For Texas and every channel, not only Facebook, read our guide to [attorney advertising rules](/blog/attorney-advertising-rules). Rules in other states differ, so check with your own state bar before you run ads." },
      { type: "p", text: "Once your ads follow the rules, the next question is who sees them. Our guide on [how to find hidden Facebook interests](/blog/find-hidden-facebook-interests) shows how to research audiences beyond the crowded legal interests." },
      { type: "h2", text: "Key takeaways" },
      { type: "ul", items: ["Lawyers can advertise on Facebook in the United States.", "State bars set the rules, and they differ on filing, labels and required details.", "Never promise outcomes, and be careful with testimonials and past results.", "See how we run compliant campaigns in [Facebook ads for lawyers](/facebook-ads-for-lawyers) and [personal injury marketing](/personal-injury-marketing)."] },
    ],
  },
  {
    slug: "attorney-advertising-rules",
    title: "Attorney Advertising Rules in Texas, Florida, California, Illinois and Pennsylvania",
    metaTitle: "Attorney Advertising Rules: TX, FL, CA, IL and PA",
    description:
      "Attorney advertising rules in 5 states from the official sources: required names, filing, labels, past results, fee claims, solicitation and lead generators.",
    category: "Legal Marketing",
    datePublished: "2026-12-17",
    dateModified: "2026-12-17",
    primaryKeyword: "attorney advertising rules",
    related: { label: "See law firm advertising", href: "/law-firm-advertising" },
    faqs: [
      {
        q: "Which states require lawyers to file ads with the state bar?",
        a: "Of the five states in this guide, Texas and Florida have filing rules. Texas requires non-exempt ads to be filed within 10 days after first use with a $100 fee. Florida requires many ads to be filed at least 20 days before first use. California, Illinois and Pennsylvania have no filing requirement in their Rule 7 series.",
      },
      {
        q: "Does every attorney ad need to name a lawyer?",
        a: "In all five states covered here, yes. Texas requires a responsible lawyer and that lawyer's primary practice location. Florida and Pennsylvania require a responsible lawyer or firm and the office city or town. California and Illinois require the name and address of a responsible lawyer or firm.",
      },
      {
        q: "Can a law firm advertise no fee unless we win?",
        a: "Yes, with a cost disclosure. Texas, California and Pennsylvania all require a contingent fee or no fee without recovery claim to say whether the client pays costs or expenses.",
      },
      {
        q: "Can law firms pay for leads?",
        a: "The rules allow paying for advertising but not for recommendations. Texas allows lead generators only if they do not recommend the lawyer or imply a free referral or case analysis. Illinois, since July 1, 2025, allows the usual charges of a lead generator with disclosure to the client and bars fees tied to the outcome.",
      },
      {
        q: "Do attorney advertising rules apply to Facebook and Instagram?",
        a: "Yes. The rules cover communications about a lawyer's services in any medium. California State Bar Formal Opinion 2012-186 says the advertising rules are not relaxed on social media, and Texas and Florida name social media messages in their solicitation label rules.",
      },
    ],
    body: [
      { type: "h2", text: "What attorney advertising rules cover" },
      { type: "p", text: "Every state regulates how lawyers advertise through its rules of professional conduct, usually in a Rule 7 series. The rules apply to every channel: TV, billboards, websites, search ads, Facebook and Instagram, texts and email. This guide compares five large personal injury markets, Texas, Florida, California, Illinois and Pennsylvania, using only the official rules, with a link to each source. It is a summary, not legal advice, and your firm should review its own ads against the full rules. For Facebook ads only, read [can lawyers advertise on Facebook](/blog/can-lawyers-advertise-on-facebook)." },
      { type: "h2", text: "The rules every state shares" },
      { type: "ul", items: ["No false or misleading statements, including leaving out a fact a reader needs.", "No guarantees or predictions about the result of a case.", "Care with past results and testimonials, which can create unjustified expectations.", "A responsible lawyer or firm named in the ad.", "Limits on live, real-time solicitation of people who have not asked to be contacted.", "No paying someone to recommend the lawyer. Paying for advertising is allowed."] },
      { type: "h2", text: "Attorney advertising rules in 5 states at a glance" },
      {
        type: "table",
        caption: "Attorney advertising rules compared across five states",
        head: ["State", "Who the ad must name", "Filing with the bar", "Label on targeted solicitations"],
        rows: [
          ["Texas", "A responsible lawyer and that lawyer's primary practice location", "Within 10 days after first use, $100 fee; website pages other than the homepage exempt", "ADVERTISEMENT, as the first word of a text or social message or an email subject line"],
          ["Florida", "A responsible lawyer or firm and the city, town or county of an office", "Many ads at least 20 days before first use; websites exempt", "Advertisement, first in targeted social ads and texts"],
          ["California", "Name and address of a responsible lawyer or firm", "None in Rules 7.1 to 7.5", "Advertisement, or similar words"],
          ["Illinois", "Name and office address of a responsible lawyer or firm", "None in Rules 7.1 to 7.3", "Advertising Material"],
          ["Pennsylvania", "A responsible lawyer or firm and the city or town of the office", "None in Rules 7.1 to 7.3", "No label stated in Rules 7.1 to 7.3"],
        ],
      },
      { type: "h2", text: "Texas attorney advertising rules" },
      { type: "p", text: "Texas rules are in Part VII of the Texas Disciplinary Rules of Professional Conduct. Rule 7.02 requires every ad to name a lawyer responsible for its content and that lawyer's primary practice location, and an ad that offers contingent fees must say whether the client pays other expenses, such as litigation costs. Under Rule 7.01(g), if an advertised verdict was later reduced, reversed or settled for less, the ad must state what the client actually received, with equal or greater prominence." },
      { type: "p", text: "Rule 7.03 bars in-person and live, interactive phone or social media solicitation of non-clients, with narrow exceptions, and targeted solicitations must start with ADVERTISEMENT. Under Rules 7.04 and 7.05, non-exempt ads are filed with the Advertising Review Committee within 10 days after first use with a $100 fee. Firms can ask for optional pre-approval at least 30 days before an ad runs, and an unfiled ad can bring a $250 fine plus the review fee. Sources: [Texas Disciplinary Rules, Part VII](https://www.texasbar.com/AM/Template.cfm?Section=Home&ContentID=67638&Template=/CM/ContentDisplay.cfm) and [State Bar of Texas advertising review](https://www.texasbar.com/AM/Template.cfm?Section=Advertising_Review&Template=/CM/HTMLDisplay.cfm&ContentID=60143). See [personal injury law firm marketing in Texas](/law-firm-marketing/texas)." },
      { type: "h2", text: "Florida attorney advertising rules" },
      { type: "p", text: "Florida rules are Rules 4-7.11 to 4-7.22 of the Rules Regulating The Florida Bar. Rule 4-7.13 bars misleading ads, including ads that predict or guarantee results, and references to past results must be objectively verifiable. Testimonials need a disclaimer that prospective clients may not get the same or similar results. Ads must name a responsible lawyer or firm and the city, town or county of an office." },
      { type: "p", text: "Under Rules 4-7.19 and 4-7.20, many TV, radio, print and internet ads must be filed for review at least 20 days before first use, with a $250 fee when filed on time. Law firm websites are exempt. A targeted social media ad or text must begin with the word advertisement, and a direct solicitation about an accident may not be sent until 30 days have passed. Source: [The Florida Bar advertising guidance](https://www.floridabar.org/ethics/etad/). See [personal injury law firm marketing in Florida](/law-firm-marketing/florida)." },
      { type: "h2", text: "California attorney advertising rules" },
      { type: "p", text: "California rules are Rules 7.1 to 7.5 of the Rules of Professional Conduct, effective November 1, 2018. The comments to Rule 7.1 say an express guarantee of a result is misleading, and that a no fee without recovery claim is misleading unless it says whether the client will be liable for costs. Rule 7.2 requires the name and address of a responsible lawyer or firm, bars paying anyone to recommend a lawyer and allows paying the reasonable costs of advertising, including marketing vendors." },
      { type: "p", text: "Rule 7.3 requires targeted written or electronic solicitations to carry the word Advertisement or similar words and limits live solicitation. State Bar Formal Opinion 2012-186 says the advertising rules are not relaxed on social media. Sources: [California Rules of Professional Conduct, Chapter 7](https://www.calbar.ca.gov/sites/default/files/portals/0/documents/rules/Rules-of-Professional-Conduct-7.pdf) and [Formal Opinion 2012-186](https://www.calbar.ca.gov/sites/default/files/2025-11/CAL%202012-186%20%2812-21-12%29.pdf). See [personal injury law firm marketing in California](/law-firm-marketing/california)." },
      { type: "h2", text: "Illinois attorney advertising rules" },
      { type: "p", text: "Illinois Rule 7.1 bars false or misleading communications, including leaving out a fact needed to keep a statement from misleading, and its comments say past results can mislead without context. Rule 7.2 requires the name and office address of a responsible lawyer or firm. Rule 7.2 was amended effective July 1, 2025: a lawyer may pay the usual charges of a lead generator or similar service, the arrangement must be disclosed to the client, and fees may not be tied to the outcome or a share of legal fees." },
      { type: "p", text: "Rule 7.3 limits live solicitation and requires targeted solicitations to say Advertising Material. Sources: [Illinois Rule 7.1](https://www.illinoiscourts.gov/resources/4ebe98db-481b-40d2-9846-c7986e2abe72/file), [Rule 7.2](https://www.illinoiscourts.gov/resources/39c73f58-b094-4603-84a9-a590a1f17b97/file) and [Rule 7.3](https://www.illinoiscourts.gov/resources/f043b2de-4071-42b8-b0e9-5d2064cb5202/file). See [personal injury law firm marketing in Chicago](/law-firm-marketing/chicago-il)." },
      { type: "h2", text: "Pennsylvania attorney advertising rules" },
      { type: "p", text: "Pennsylvania's Rule 7.2 is one of the most detailed on ad content. Paid endorsements must be disclosed, celebrity endorsements are not allowed, and dramatizations must be labeled. A no fee unless we win claim must say the client is liable for certain expenses, if that is the case, and an advertised fee must be honored for 90 days. Ads must name a responsible lawyer or firm and the city or town of the office, and a specialty claim that is not certified needs a disclaimer." },
      { type: "p", text: "The comments to Rule 7.3 treat text messages as live person-to-person contact for solicitation. Source: [Pennsylvania Rules of Professional Conduct](https://www.padisciplinaryboard.org/for-attorneys/rules/rule/3/the-rules-of-professional-conduct). See [personal injury law firm marketing in Philadelphia](/law-firm-marketing/philadelphia-pa) and [Pittsburgh](/law-firm-marketing/pittsburgh-pa)." },
      { type: "h2", text: "Fee claims, past results and lead generators compared" },
      {
        type: "table",
        caption: "How five states treat fee claims, past results and paid lead sources",
        head: ["State", "No fee unless we win", "Past results", "Paying for leads"],
        rows: [
          ["Texas", "Must say whether the client pays other expenses", "If a verdict was reduced, state what the client received", "Lead generators allowed only if they do not recommend the lawyer or imply a free referral or case analysis"],
          ["Florida", "Not covered in this summary", "Must be objectively verifiable", "Rule 4-7.22 covers paid referral sources, called qualifying providers"],
          ["California", "Must say whether the client is liable for costs", "Can mislead if it creates unjustified expectations", "No paying for recommendations; paying marketing vendors allowed"],
          ["Illinois", "Not covered in this summary", "Can mislead without context", "Usual charges allowed with client disclosure; no outcome based fees"],
          ["Pennsylvania", "Must say the client is liable for expenses, if so", "Disclaimers can keep results from misleading", "Paid endorsements must be disclosed"],
        ],
      },
      { type: "callout", title: "Other states", text: "This guide covers five states we have read from the official source. Every other state has its own version of these rules, and some add filing, labels or waiting periods. Check with your own state bar before you run ads." },
      { type: "h2", text: "A compliance checklist for any law firm ad" },
      { type: "ol", items: ["Read your state bar's current advertising rules.", "Name the responsible lawyer or firm and the office location in the ad.", "Remove any promise or prediction about results.", "Add context or disclaimers to past results and testimonials.", "Add the cost disclosure to any no fee unless we win claim.", "Check whether your state requires filing, and file on time.", "Label targeted solicitations the way your state requires.", "Only call or text people who asked to be contacted.", "Make sure any lead source you pay does not recommend your firm.", "Have a lawyer at your firm approve every ad and landing page."] },
      { type: "h2", text: "Key takeaways" },
      { type: "ul", items: ["Attorney advertising rules apply to every channel, including Facebook and Instagram.", "Texas and Florida have filing rules; California, Illinois and Pennsylvania do not in their Rule 7 series.", "All five states require a responsible lawyer or firm in the ad.", "Fee claims and past results need extra care in every state.", "See how we plan compliant campaigns in [law firm advertising](/law-firm-advertising) and [Facebook ads for lawyers](/facebook-ads-for-lawyers)."] },
    ],
  },
  {
    slug: "law-firm-advertising-examples",
    title: "Law Firm Advertising Examples: 7 Ad Templates for Personal Injury Firms",
    metaTitle: "Law Firm Advertising Examples: 7 PI Ad Templates",
    description:
      "Law firm advertising examples you can adapt: Facebook, Google and retargeting ad templates for personal injury firms, plus the ad mistakes that break bar rules.",
    category: "Legal Marketing",
    datePublished: "2026-12-18",
    dateModified: "2026-12-30",
    primaryKeyword: "law firm advertising examples",
    related: { label: "See law firm advertising", href: "/law-firm-advertising" },
    faqs: [
      {
        q: "What should a law firm ad include?",
        a: "At minimum, a clear offer, a next step and whatever your state requires, which usually means the name of a responsible lawyer or firm and often the office location. Some states also require a label such as advertisement on targeted ads, and a cost disclosure on any no fee unless we win claim.",
      },
      {
        q: "What are examples of unethical attorney advertising?",
        a: "Common examples are guaranteeing or predicting a result, advertising a verdict without saying the client received less after it was reduced, a no fee claim with no cost disclosure, undisclosed paid endorsements and unlabeled dramatizations. Each of these is covered by state rules such as Texas Rule 7.01, California Rule 7.1 and Pennsylvania Rule 7.2.",
      },
      {
        q: "Can I copy these law firm ad templates?",
        a: "Yes, they are written to be adapted. Replace every bracket with your own details, remove anything that is not true for your firm, and have a lawyer at your firm check the final ad against your state bar's rules before it runs.",
      },
      {
        q: "Can a small law firm use these Facebook ad templates?",
        a: "Yes. Start with one template for the case type you most want, fill in your own details, and run it to the areas you serve with a short screening form. Make sure someone can call every lead within minutes, then add a second case type once the first produces signed cases.",
      },
      {
        q: "Are there real results from law firm Facebook ads?",
        a: "Yes. Our published law firm campaigns include 530 leads in 7 days at $26.93 per lead for a Texas personal injury firm, 76 MVA leads in 5 days at $17.13 per lead and 203 MVA leads in 21 days at $18.69 per lead. Each figure comes from a dated Meta Ads dashboard.",
      },
      {
        q: "Which type of ad works best for a personal injury firm?",
        a: "It depends on the moment. Google search ads reach people already looking for a lawyer. Facebook and Instagram ads reach people earlier, often before they search, and need screening questions. Many firms run both and compare them on cost per signed case.",
      },
    ],
    body: [
      { type: "p", text: "Good law firm advertising examples share one structure: a hook that names the reader's situation, a short body, one clear next step and the details the state bar requires, such as the responsible lawyer and office location. Below are 7 templates for Facebook, Google and retargeting, a print ad layout, design tips, the real results our law firm campaigns produced, and the mistakes that break bar rules." },
      { type: "h2", text: "How to use these law firm advertising examples" },
      { type: "p", text: "These are templates we wrote for this guide, not ads copied from client accounts. Each one shows the structure we use for personal injury firms: a hook that names the situation, a short body, one clear next step and the details state bars require. Replace every [bracket] with your own facts, delete anything that is not true for your firm, and have a lawyer at your firm approve the final version. This is not legal advice." },
      { type: "callout", title: "Before you run any example", text: "Check your state's rules first. Our guide to [attorney advertising rules](/blog/attorney-advertising-rules) compares Texas, Florida, California, Illinois and Pennsylvania, with links to the official rules." },
      { type: "h2", text: "Facebook ad examples for personal injury lawyers" },
      { type: "h3", text: "1. Car accident ad (Facebook and Instagram)" },
      { type: "ul", items: ["Primary text: Hurt in a car accident in [City] in the last few months? [Firm Name] helps injured drivers and passengers understand their options. Answer 5 short questions and our team will call you back.", "Headline: Car accident in [City]? See your options", "Button: Learn More", "Required details: [Responsible lawyer], [City] office. Add your state's label if it applies.", "Form questions: date of the accident, injuries, medical treatment, who was at fault, already have a lawyer?"] },
      { type: "h3", text: "2. Truck accident ad" },
      { type: "ul", items: ["Primary text: Injured in a crash with a semi truck or delivery truck in [State]? Truck cases involve the driver, the trucking company and its insurer. [Firm Name] can explain how these cases work. Tap below to answer a few questions.", "Headline: Hit by a truck in [State]?", "Button: Learn More", "Form questions: date, type of truck, injuries, police report filed, current lawyer"] },
      { type: "h3", text: "3. Workers comp ad" },
      { type: "ul", items: ["Primary text: Hurt at work in [State]? Workers' compensation rules have deadlines. [Firm Name] helps injured workers understand the claim process. Answer a few questions to see if we can help.", "Headline: Injured on the job in [State]?", "Button: Learn More", "Form questions: date of injury, employer in [State], injury reported to employer, treatment, current lawyer"] },
      { type: "p", text: "For where workers' comp leads come from and how to screen them, see [how to get workers' comp leads](/blog/how-to-get-workers-comp-leads)." },
      { type: "h3", text: "4. Mass tort ad" },
      { type: "ul", items: ["Primary text: Did you use [Product] between [Year] and [Year]? [Firm Name] is reviewing claims related to [Product]. Answer a few questions to see if you may qualify.", "Headline: Used [Product]? See if you may qualify", "Button: Learn More", "Form questions: product used, dates of use, diagnosis, date of diagnosis, current lawyer"] },
      { type: "p", text: "Mass tort ads also have to follow Meta's advertising standards, which do not allow ads that assert or imply the viewer has a medical condition. Ask about product use in the ad and leave the diagnosis question for the form. See [mass tort leads](/mass-tort-leads) for how we screen claimants." },
      { type: "h2", text: "Google Ads examples for law firms" },
      { type: "p", text: "Google responsive search ads take headlines of up to 30 characters and descriptions of up to 90 characters. Google mixes them, so every headline has to make sense on its own." },
      { type: "h3", text: "5. Car accident search ad" },
      { type: "ul", items: ["Headlines: Car Accident Lawyer [City] | Hurt in a Car Crash? | Talk to a Lawyer Today | Local [City] Injury Firm", "Description 1: Injured in a crash in [City]? Answer a few questions and our team will call you back today.", "Description 2: [Firm Name], [City] office. [Responsible lawyer]. Add a fee statement only with the cost disclosure your state requires.", "Landing page: a car accident page with a short screening form, not your homepage"] },
      { type: "h3", text: "6. Workers comp search ad" },
      { type: "ul", items: ["Headlines: Workers Comp Lawyer [City] | Hurt at Work in [State]? | Questions About Your Claim?", "Description: Injured on the job? Learn how workers' comp works in [State] and talk to [Firm Name] about your claim.", "Negative keywords to add: jobs, salary, school, forms, free template"] },
      { type: "h2", text: "Retargeting ad example" },
      { type: "h3", text: "7. Follow-up ad for people who visited but did not call" },
      { type: "ul", items: ["Primary text: Still have questions after your accident? [Firm Name] answers calls and messages from [hours]. Tap to finish your short form or call [phone].", "Headline: Questions about your case?", "Audience: people who visited your accident pages in the last 30 days and did not submit a form", "Keep it general: no mention of the person's injury or case"] },
      { type: "p", text: "For how these ads fit into one campaign per case type, see [Facebook ads for lawyers](/facebook-ads-for-lawyers) and [Google Ads for lawyers](/google-ads-for-lawyers). To choose who sees the Facebook examples, see [how to find hidden Facebook interests](/blog/find-hidden-facebook-interests)." },
      { type: "h2", text: "Law firm print ad example" },
      { type: "p", text: "Print ads in local papers, magazines and directories follow the same structure, with less room and no form. This layout works for a quarter page or a full page." },
      { type: "ul", items: ["Headline: Hurt in an accident in [City]? Talk to a local injury lawyer.", "Body: One or two short sentences on the cases you take and the areas you serve.", "Next step: one phone number and one short web address or QR code that goes to a matching landing page.", "Required details: [Responsible lawyer], [City] office, and any label or disclosure your state requires.", "Tracking: use a phone number and web address that appear only in this ad, so you can count the calls and visits it produces."] },
      { type: "h2", text: "Law firm ad design tips" },
      { type: "ul", items: ["Lead with the reader's situation, not the firm's name.", "Use one message and one next step per ad.", "Keep text readable on a phone: short lines and high contrast.", "Use real photos of your lawyers or office, or simple graphics. Many states restrict dramatizations and actors unless they are labeled.", "Match the landing page to the ad, so the headline the person clicked is the first thing they see."] },
      { type: "h2", text: "Running these templates at a small law firm" },
      { type: "p", text: "A small firm does not need many ads to start. Pick one case type, run one Facebook ad and one form for it in the areas you serve, and make sure someone can call every lead within minutes. Once that campaign produces signed cases at a cost you can live with, add the next case type." },
      { type: "h2", text: "Real results from law firm ads built this way" },
      { type: "p", text: "The templates above follow the same structure as the campaigns we run for personal injury firms. These are real results from those campaigns, each read from a dated Meta Ads dashboard. Past results do not guarantee future results; cost depends on state, case type and intake speed." },
      {
        type: "table",
        caption: "Published law firm Meta Ads results",
        head: ["Campaign", "Leads", "Cost per lead", "Ad spend", "Dates"],
        rows: [
          ["Texas personal injury firm", "530 in 7 days", "$26.93", "$14,270", "Jun 1 to Jun 7, 2026"],
          ["MVA campaign", "76 in 5 days", "$17.13", "$1,301.63", "Jul 27 to Jul 31, 2026"],
          ["MVA, 5 campaigns", "203 in 21 days", "$18.69", "$3,793.86", "Jul 1 to Jul 21, 2026"],
        ],
      },
      { type: "callout", title: "Want ads like these run for your firm?", text: "We build and run [Facebook ads for lawyers](/facebook-ads-for-lawyers) in your firm's own ad account: one campaign per case type, screening on every lead and reporting on cost per signed case." },
      { type: "h2", text: "Attorney advertising examples that break the rules" },
      { type: "p", text: "These are patterns, not real ads, drawn from the official rules in the five states we cover. Each one can turn a working campaign into a bar complaint." },
      {
        type: "table",
        caption: "Common attorney advertising mistakes and the rules they break",
        head: ["Mistake", "Example wording", "Why it is a problem"],
        rows: [
          ["Guaranteeing a result", "We will win your case", "California Rule 7.1 comments call an express guarantee misleading; Florida bars predicting results"],
          ["No fee claim without costs", "No fee unless we win", "Texas, California and Pennsylvania require saying whether the client pays costs or expenses"],
          ["Reduced verdict shown as full", "We won $2 million", "Texas Rule 7.01(g): if the verdict was reduced, state what the client received"],
          ["Undisclosed paid endorsement", "A paid actor posing as a past client", "Pennsylvania requires paid endorsements to be disclosed and dramatizations labeled"],
          ["Missing required details", "An ad with no lawyer or office named", "All five states require a responsible lawyer or firm in the ad"],
          ["Implying a diagnosis", "Have you been diagnosed with [condition]?", "Breaks Meta's personal attributes policy, so the ad can be rejected"],
        ],
      },
      { type: "h2", text: "A checklist for every law firm ad" },
      { type: "ol", items: ["One case type and one area per ad.", "A hook that names the situation, not a promise.", "One next step, with a short screening form.", "Responsible lawyer or firm and office location named.", "Cost disclosure on any fee statement.", "Your state's label where it applies.", "Approved by a lawyer at your firm before it runs.", "Tracked to signed cases, not only to leads."] },
      { type: "h2", text: "Key takeaways" },
      { type: "ul", items: ["Good law firm ads name a situation, offer one next step and include what the state bar requires.", "Facebook ads need screening questions; Google ads need tight keywords and negatives.", "Never guarantee results, and disclose costs on any no fee claim.", "See how we plan campaigns in [law firm advertising](/law-firm-advertising), and judge every ad with the [cost per signed case calculator](/cost-per-signed-case-calculator)."] },
    ],
  },
  {
    slug: "facebook-ads-for-personal-injury-lawyers",
    title: "How to Run Facebook Ads for Personal Injury Lawyers: 7 Steps",
    metaTitle: "Facebook Ads for Personal Injury Lawyers: 7-Step Guide",
    description:
      "7 steps to run Facebook ads for personal injury lawyers: case types, audiences, ad creative, screening forms, follow-up and tracking signed cases.",
    category: "Legal Marketing",
    datePublished: "2026-11-30",
    dateModified: "2026-12-24",
    primaryKeyword: "how to run facebook ads for personal injury lawyers",
    related: { label: "See Facebook ads for lawyers", href: "/facebook-ads-for-lawyers" },
    faqs: [
      {
        q: "How do you run Facebook ads for a personal injury law firm?",
        a: "Pick one case type, research the audience, write an ad for that situation, send clicks to a short screening form, reply to every lead within seconds, call within minutes and track each lead to a signed case. Then move budget toward what signs.",
      },
      {
        q: "How much should a personal injury firm spend on Facebook ads?",
        a: "Start with a budget your intake team can follow up on quickly, then scale what produces signed cases. In our published campaigns, leads cost $17.13 to $26.93 each; your cost depends on your state, case types and intake speed.",
      },
      {
        q: "What should a personal injury Facebook ad say?",
        a: "It should speak to one situation, such as a recent car crash, explain the next step in plain words and name the responsible law firm. It must not promise or predict a result, and it has to follow your state bar's advertising rules.",
      },
      {
        q: "Should personal injury ads use lead forms or a landing page?",
        a: "Either can work. Instant forms are faster to fill in, while a landing page gives more room to explain and screen. What matters most is that the form asks qualifying questions and that the lead gets a reply right away.",
      },
      {
        q: "Do Facebook ads for personal injury lawyers also run on Instagram?",
        a: "Yes. Campaigns built in Meta Ads Manager can show on Facebook, Instagram and Messenger from one ad account. Most personal injury firms let Meta choose the placements at first, then check which ones produce signed cases and move budget toward them.",
      },
      {
        q: "How long before Facebook ads bring personal injury cases?",
        a: "Leads can start soon after the ads are approved and running. Signed cases take longer, because they depend on how fast your team calls, how well leads are screened and how long your sign-up process takes.",
      },
    ],
    body: [
      { type: "h2", text: "How do you run Facebook ads for personal injury lawyers?" },
      { type: "p", text: "You run Facebook ads for a personal injury firm in seven steps: choose one case type, research the audience, write an ad for that situation, screen every click with a short form, reply in seconds, call in minutes and track each lead to a signed case. If you would rather have this built and run for you, see our [Facebook ads for lawyers](/facebook-ads-for-lawyers) service." },
      { type: "h2", text: "The 7 steps at a glance" },
      {
        type: "table",
        caption: "Seven steps to run Facebook ads for a personal injury law firm",
        head: ["Step", "What you do", "Why it matters"],
        rows: [
          ["1. Case type", "Pick one: car, truck, motorcycle, rideshare or another injury", "One message per situation converts better than a general ad"],
          ["2. Audience", "Research who is likely to need that help, in the areas you serve", "Stops you bidding on the same audiences as every other firm"],
          ["3. Ad creative", "Write video and image ads for that one situation", "People respond to an ad that describes their own problem"],
          ["4. Screening form", "Ask about the incident, injuries, treatment and representation", "Filters out people your firm cannot help"],
          ["5. Instant reply", "Send a text and email the moment the form is submitted", "Shows the firm is responsive before a competitor calls"],
          ["6. Fast call", "Have intake call within minutes", "The first firm to speak to the person often signs them"],
          ["7. Tracking", "Mark every lead as signed, declined or lost", "Lets you move budget toward what produces cases"],
        ],
      },
      { type: "h2", text: "Step 1: Choose one case type" },
      { type: "p", text: "A general ad that says you handle all injuries gives nobody a reason to stop scrolling. Start with the case type your firm most wants, and build one campaign for it. Car accidents are the usual starting point because they are the most common. Truck, motorcycle and rideshare cases can follow as separate campaigns, each with its own ad and questions. See how we split them on our [exclusive MVA leads](/exclusive-mva-leads) page." },
      { type: "h2", text: "Step 2: Research the audience" },
      { type: "p", text: "Most personal injury advertisers target the same broad legal and insurance interests, which makes those audiences crowded and expensive. Look one step further: the tools, publications, jobs and situations connected to the people most likely to need you, in the cities and counties you serve. Our guide on [how to find hidden Facebook interests](/blog/find-hidden-facebook-interests) walks through the workflow, and the [Sniper Method mastermind](/private-mastermind/personal-injury-facebook-ads) shows it on real accident campaigns." },
      { type: "h2", text: "Step 3: Write ads for one situation" },
      { type: "p", text: "A good personal injury ad does three things. It names the situation, for example a crash in the last few weeks. It explains the next step in plain words. And it tells the person who is speaking, by naming the law firm. Short video usually works well, but test image ads too." },
      { type: "ul", items: ["Describe the situation, not your firm's history.", "Explain what happens after they fill in the form.", "Name the responsible lawyer or law firm.", "Never promise or predict a result or a settlement amount.", "Use a disclaimer if you mention past results or a client's story."] },
      { type: "callout", title: "Check your state's rules first", text: "Attorney advertising is regulated by each state bar. Some states require a label, a named office location or filing before an ad runs. Read [can lawyers advertise on Facebook](/blog/can-lawyers-advertise-on-facebook) for four states we have checked against the official rules." },
      { type: "h2", text: "Example: a car accident ad" },
      { type: "p", text: "Here is an example of how the pieces fit together for one case type. It is an illustration of the structure, not a real ad or a result." },
      {
        type: "table",
        caption: "Example structure of a personal injury Facebook ad",
        head: ["Part", "Example"],
        rows: [
          ["Situation", "Hurt in a car crash in the last 30 days?"],
          ["Next step", "Answer 5 short questions and a member of our team will call you."],
          ["Who is speaking", "The name of the law firm and the responsible attorney"],
          ["What it avoids", "Any promise of money, a result or a settlement amount"],
          ["Where it goes", "A short form that asks the screening questions in step 4"],
        ],
      },
      { type: "h2", text: "Step 4: Screen every click" },
      { type: "p", text: "Without screening, a campaign fills intake with people who were not injured, were at fault or already have a lawyer. A short form fixes that. Ask only what your team would ask on the first call." },
      { type: "ol", items: ["What happened, and when?", "Were you injured?", "Have you seen a doctor or had treatment?", "Who was at fault?", "Do you already have a lawyer?", "What is the best number and time to reach you?"] },
      { type: "h2", text: "Step 5 and 6: Reply in seconds, call in minutes" },
      { type: "p", text: "An injured person who fills in one form often fills in several. An automatic text and email, sent the moment the form is submitted, tells them your firm is paying attention. A call from intake within minutes, with their answers on screen, usually decides who signs the client. This follow-up system is covered in detail on our [legal intake](/legal-intake) page." },
      { type: "h2", text: "Step 7: Track signed cases, not clicks" },
      { type: "p", text: "Cost per lead tells you what a form fill costs. It does not tell you what a client costs. Mark every lead with an outcome, then divide what you spent by the cases you signed. In our published campaigns, a Texas personal injury firm received 530 leads in 7 days at $26.93 per lead, and two accident campaigns ran at $17.13 and $18.69 per lead. Those are lead costs from specific campaigns, not a forecast for yours. Read [how much personal injury leads cost](/blog/how-much-do-personal-injury-leads-cost) for how to work out cost per signed case." },
      { type: "h2", text: "How much to budget for a first campaign" },
      { type: "p", text: "Set the first budget by how many leads your intake team can call quickly, not by what you hope to sign. Divide the monthly budget by a realistic cost per lead to see how many leads to expect, then check that your team can call every one within minutes. Our published accident campaigns ran at $17.13 to $26.93 per lead; your cost will depend on your state, case type and screening. The [cost per signed case calculator](/cost-per-signed-case-calculator) turns those numbers into a cost per client." },
      { type: "h2", text: "Common mistakes" },
      { type: "ul", items: ["One ad for every case type.", "Forms that ask only for a name and phone number.", "Leads that sit in an inbox for hours.", "Judging the campaign on cost per lead alone.", "Skipping the state bar check on ads and landing pages.", "Running ads in someone else's ad account, so you keep nothing if you stop."] },
      { type: "h2", text: "Key takeaways" },
      { type: "ul", items: ["Run one campaign per case type, with its own ad and screening questions.", "Research audiences beyond the obvious legal interests.", "Reply in seconds and call in minutes.", "Track every lead to a signed case and move budget toward what signs.", "For the wider strategy, see [personal injury marketing](/personal-injury-marketing)."] },
    ],
  },
  ...GUIDE_POSTS,
];

export function getPost(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}

export function readingMinutes(post: Post): number {
  const words = post.body
    .map((b) => ("text" in b ? b.text : "items" in b ? b.items.join(" ") : "rows" in b ? b.rows.flat().join(" ") : ""))
    .concat(post.faqs.map((f) => `${f.q} ${f.a}`))
    .join(" ")
    .split(/\s+/).length;
  // Body plus the visible FAQ section, at an average reading speed of 200 words a minute.
  return Math.max(1, Math.round(words / 200));
}

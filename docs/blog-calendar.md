# Daily blog calendar: scalewithads.us

One article per day. Each article targets one search question, answers it in the first paragraph, and links to one service page with the keyword as the link text. Topics come from Search Console queries (to 29 Nov 2026) and the 25 Nov keyword plan.

## Rules for every article

- One primary keyword per article. It must not be the main keyword of a service page (no conflicts: the article answers a question, the service page sells the service).
- Open with an H2 that repeats the question and a 40 to 60 word direct answer.
- At least 900 words, with a table or numbered steps, a "Key takeaways" list and 4 to 6 FAQs (FAQPage schema matches the visible text).
- Only real numbers: the 3 published campaigns (76 MVA leads in 5 days at $17.13; 203 MVA leads in 21 days at $18.69; 530 leads in 7 days at $26.93 for a Texas PI firm). State bar rules and statistics only from official sources already verified (Florida, California, Illinois, Pennsylvania), with links. Workers comp and mass tort have no published results.
- No em dashes, no outcome guarantees, no named competitors.
- First paragraph links to the target service page. 2 to 4 more internal links.
- Title 60 characters or fewer, description 155 or fewer.

## Daily routine

1. Take the next row with status "todo". Check Search Console data for a better-performing angle on the same topic.
2. Add the post to `src/lib/blog.ts`, set status to "done" with the date here.
3. Build, check (1 H1, title, description, schema, no em dash, mobile), commit as DEVSYNX, merge, deploy to Hostinger.
4. Indexing: IndexNow pings automatically on merge. Resubmit the sitemap to Search Console. Report the new URL plus the 4 highest-priority not-yet-indexed URLs for manual "Request indexing".

## Calendar

| # | Date | Status | Slug | Title | Primary keyword | Links to |
|---|---|---|---|---|---|---|
| 1 | 29 Nov | done | can-lawyers-advertise-on-facebook | Can Lawyers Advertise on Facebook? Rules in 4 States | can lawyers advertise on facebook | /facebook-ads-for-lawyers |
| 2 | 30 Nov | done (30 Nov) | facebook-ads-for-personal-injury-lawyers | How to Run Facebook Ads for Personal Injury Lawyers: 7 Steps | how to run facebook ads for personal injury lawyers | /facebook-ads-for-lawyers |
| 3 | 1 Dec | todo | how-to-buy-attorney-leads | How to Buy Attorney Leads Without Wasting Budget | how to buy attorney leads | /pay-per-lead-for-attorneys |
| 4 | 2 Dec | todo | how-to-track-law-firm-leads | How to Track Law Firm Leads From Ad to Signed Case | how to track law firm leads | /cost-per-signed-case-calculator |
| 5 | 3 Dec | todo | how-to-get-personal-injury-clients | How to Get Personal Injury Clients: 7 Channels Compared | how to get personal injury clients | /personal-injury-marketing |
| 6 | 4 Dec | todo | exclusive-vs-shared-legal-leads | Exclusive vs Shared Legal Leads: Which Signs More Cases? | exclusive vs shared leads | /legal-lead-generation |
| 7 | 5 Dec | done (2 Dec, keyword plan) | what-is-a-mass-tort | Mass Tort: What It Is and How It Works for Law Firms | mass tort | /mass-tort-leads |
| 8 | 6 Dec | todo | how-to-get-car-accident-clients | How to Get Car Accident Clients for Your Law Firm | how to get car accident clients | /car-accident-leads |
| 9 | 7 Dec | todo | speed-to-lead-for-law-firms | Speed to Lead for Law Firms: Why Minutes Decide the Case | speed to lead law firm | /legal-intake |
| 10 | 8 Dec | todo | law-firm-intake-questions | Law Firm Intake Questions: What to Ask Every New Lead | law firm intake questions | /legal-intake |
| 11 | 9 Dec | todo | florida-bar-advertising-rules | Florida Bar Advertising Rules for Social Media Ads | florida bar advertising rules | /law-firm-marketing/florida |
| 12 | 10 Dec | todo | law-firm-sign-rate | Law Firm Sign Rate: What It Is and How to Raise It | law firm sign rate | /cost-per-signed-case-calculator |
| 13 | 11 Dec | todo | how-to-get-mass-tort-leads | How to Get Mass Tort Leads: Criteria, Ads and Screening | how to get mass tort leads | /mass-tort-leads |
| 14 | 12 Dec | todo | law-firm-facebook-ad-examples | Law Firm Facebook Ad Examples: What a Compliant Ad Includes | law firm facebook ads examples | /facebook-ads-for-lawyers |
| 15 | 13 Dec | todo | personal-injury-ppc | Personal Injury PPC: How to Stop Wasting Clicks | personal injury ppc | /google-ads-for-lawyers |
| 16 | 14 Dec | todo | how-to-choose-a-law-firm-marketing-agency | How to Choose a Law Firm Marketing Agency: 10 Questions | law firm marketing agency | /law-firm-marketing |
| 17 | 15 Dec | todo | workers-comp-marketing | Workers Comp Marketing for Law Firms: What Works | workers comp marketing | /workers-comp-leads |
| 18 | 16 Dec | todo | how-to-get-truck-accident-cases | How to Get Truck Accident Cases for Your Law Firm | how to get truck accident cases | /truck-accident-leads |
| 19 | 17 Dec | todo | how-to-get-motorcycle-accident-cases | How to Get Motorcycle Accident Cases: A Guide for Attorneys | how to get motorcycle accident cases | /motorcycle-accident-leads |
| 20 | 18 Dec | todo | law-firm-crm-and-lead-tracking | Law Firm CRM and Lead Tracking: From Ad to Signed Case | law firm lead tracking | /tracking-and-attribution |
| 21 | 19 Dec | todo | illinois-lawyer-advertising-rules | Illinois Lawyer Advertising Rules, Including Lead Generators | illinois lawyer advertising rules | /law-firm-marketing/chicago-il |
| 22 | 20 Dec | todo | legal-marketing-budget | How Much Should a Law Firm Spend on Marketing? | law firm marketing budget | /law-firm-marketing |
| 23 | 21 Dec | todo | rideshare-accident-leads | Rideshare Accident Leads: Uber and Lyft Cases Explained | rideshare accident leads | /exclusive-mva-leads |
| 24 | 22 Dec | todo | california-attorney-advertising-rules | California Attorney Advertising Rules for Online Ads | california attorney advertising rules | /law-firm-marketing/los-angeles-ca |
| 25 | 23 Dec | todo | meta-conversions-api-for-law-firms | Meta Conversions API for Law Firms: Why It Lowers Lead Cost | conversions api law firm | /tracking-and-attribution |
| 26 | 24 Dec | todo | spanish-language-ads-for-law-firms | Spanish-Language Facebook Ads for Law Firms | spanish ads for law firms | /law-firm-marketing/miami-fl |
| 27 | 25 Dec | todo | pennsylvania-lawyer-advertising-rules | Pennsylvania Lawyer Advertising Rules Explained | pennsylvania lawyer advertising rules | /law-firm-marketing/philadelphia-pa |
| 28 | 26 Dec | todo | how-to-qualify-personal-injury-leads | How to Qualify Personal Injury Leads Before Intake | qualify personal injury leads | /personal-injury-lead-generation |
| 29 | 27 Dec | todo | legal-lead-generation-mistakes | 9 Legal Lead Generation Mistakes That Waste Budget | legal lead generation mistakes | /legal-lead-generation |
| 30 | 28 Dec | todo | meta-ads-agency-vs-in-house | Meta Ads Agency vs In-House: What Fits a Law Firm? | meta ads agency vs in house | /services |

Published outside the calendar on 2 Dec (keyword plan guides): intake-specialist, law-firm-branding, best-law-firm-websites, law-firm-names. The daily automatic run is paused at the owner's request (30 Nov).

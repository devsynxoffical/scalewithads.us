# SEO changelog: scalewithads.us

Baseline for this round: Google Search Console, 28 days to 21 Nov 2026: 79 impressions, 0 clicks, average position 44. "vsl meta ads" 7.3 and "meta vsl" 8.7 (shown for /metads, which redirects to /services). "mva leads" 82.0 (shown for /personal-injury-lead-generation).

## 2026-11-23: Top 10 push (round 1)

| Change | Page | Target keywords | Before | After | How to validate |
|---|---|---|---|---|---|
| Meta VSL ads section (H2, 5-step process, example from the $847K case study) and FAQ with FAQPage schema | /services | vsl meta ads, meta vsl, meta ads agency | No VSL section or FAQ on the redirect target of /metads | Section and 5 FAQs live | Position for "vsl meta ads" and "meta vsl" (goal: top 5) |
| Legal pages linked from the homepage (new "Lead generation for law firms" section) and /services (related cards now include workers comp and mass tort) | /, /services | mass tort leads, workers comp leads, car accident leads, facebook ads for lawyers, mva leads | Legal pages linked only from the menu, footer and each other | 6 legal cards on the homepage, 6 legal cards on /services | Indexing state of the 4 legal pages; internal link count |
| "MVA leads" FAQ on the PI page retargeted to "personal injury leads"; "buying MVA leads" FAQ renamed | /personal-injury-lead-generation | personal injury leads, personal injury lead generation | PI page shown for "mva leads" (82.0) and targeted it in an FAQ | "mva leads" targeted only by /exclusive-mva-leads | Which URL Google shows for "mva leads" |
| New article: How Much Do MVA Leads Cost? | /blog/how-much-do-mva-leads-cost | how much do mva leads cost | No page | Live, links to /exclusive-mva-leads, /car-accident-leads, /work | Impressions for MVA cost queries |
| New article: How to Get Workers' Comp Leads | /blog/how-to-get-workers-comp-leads | workers comp leads (supporting) | No page | Live, links to /workers-comp-leads, /mass-tort-leads | Impressions; links into /workers-comp-leads |
| Em dash removed from visible text | /services | | 1 em dash | 0 | grep |

Not changed: sitewide footer links to sister sites (none exist; the footer only links to the Facebook group and WhatsApp). Disavow file: no backlink export is available in this repo or session, so docs/disavow.txt was not generated.

## 2026-11-23: Content round (5 pages, from the DEVSYNX content brief)

/services and /personal-injury-lead-generation were also changed earlier today (round 1). The brief names both pages, so the copy, FAQs and meta were updated again. Layout, components and section order are unchanged on all 5 pages.

| Page | Target keywords | Before | After |
|---|---|---|---|
| /services | meta ads agency, best meta ads agency, facebook ads agency | Title "Meta Ads Agency for Lead Generation"; H1 "Meta Ads Agency services."; 5 FAQs; FAQPage schema only | Title "Meta Ads Agency for Client Acquisition"; H1 "Meta Ads Agency Services for Predictable Client Acquisition"; new copy in the 4 pillars and the VSL section; industry intro with links to /facebook-ads-for-lawyers, /exclusive-mva-leads and /personal-injury-lead-generation; 7 FAQs; Service + FAQPage schema |
| /facebook-ads-for-lawyers | facebook ads for lawyers, law firm facebook ads, can lawyers advertise on facebook | Title "Facebook Ads for Lawyers & Law Firms"; 6 FAQs | Title matches H1 "Facebook Ads for Lawyers That Bring Signed Cases"; proof intro, case-type cards, screening, cost and steps copy rewritten; in-text links to all 5 legal pages; 6 new FAQs |
| /personal-injury-lead-generation | personal injury leads, personal injury lead generation, exclusive personal injury leads | Title "Personal Injury Lead Generation With Facebook Ads"; 7 FAQs | Title "Personal Injury Leads From Facebook and Instagram"; H1 "...With Facebook and Instagram"; new copy in proof, case types, exclusive vs shared, how it works and who it's for; links to /exclusive-mva-leads, /car-accident-leads, /facebook-ads-for-lawyers, /blog/how-much-do-mva-leads-cost; 5 FAQs |
| /mass-tort-leads | mass tort leads, what is a mass tort, mass tort lead generation | Title "Mass Tort Leads From Facebook & Instagram Ads"; 6 FAQs | Title matches H1; "What is a mass tort?" paragraph near the top; criteria, screening and cost copy rewritten, still states no mass tort results are published; 5 FAQs |
| /exclusive-mva-leads | mva leads, exclusive mva leads, mva leads for attorneys | 6 FAQs; older description | New description; proof intro, three ways, cost, flow, accident types and ownership copy rewritten; link to /blog/how-much-do-mva-leads-cost and /facebook-ads-for-lawyers; 6 new FAQs |
| All legal pages (template, MVA, PI) | | No state bar line near the forms | "Advertising rules for attorneys vary by state. All campaigns are built to follow your state bar's advertising rules." next to every lead form |
| Sitewide footer and CTA sections | | 3 em dashes | 0 |

Checks after the build: each page has 1 H1, a unique title under 60 characters and description under 155, a canonical, valid Service + FAQPage JSON-LD that matches the visible FAQs word for word, no em dashes, no horizontal overflow at 390px.

## 2026-11-23: /privatemastermind/coaching layout and copy fix

| Before | After |
|---|---|
| H1 said "coaching" but the chip, intro, stats, buttons and list described Lead Pilot done-for-you ads ($10K minimum, revenue doubling) | The whole page is about 1-on-1 coaching: chip, intro, stats ($50M+ spent, 12 years, 1-on-1, all industries), buttons and a 6-card "What we cover in your 1-on-1 calls" grid |
| Oversized H1 (4 lines on desktop), single-column list, banner text hidden under the menu on mobile, 1 em dash | Smaller H1, 3-column card grid, banner visible on mobile, 0 em dashes; links to /leadpilot and /privatemastermind |

## 2026-11-23: /privatemastermind content replaced (owner request)

| Before | After |
|---|---|
| Hero: "We Will Install Our Proprietary ScaleWithAds Client Acquisition System", "Or We'll Keep Working With You For Free Until You Do", "Done-With-You. 1-on-1." and 4 stats ($50M+, 12 YRS, $10K+ minimum, 90 days) | Removed; hero keeps the eyebrow, H1 and video |
| "8 Core Pillars" curriculum and "Is This Private Mastermind Right For You?" qualification matrix | AI Client Acquisition Mastermind: program introduction, 4 core benefits, 6-week curriculum (12 classes, expandable topic lists), apply CTA, 6 differentiators, 14 implementation resources, who it is for, graduate support |
| 5 FAQs about the 90-day program and guarantee | 7 FAQs about the 6-week mastermind; FAQPage schema matches the visible text |
| Meta description mentioned "8 core growth pillars" | "A 6-week Meta Ads mastermind for agencies: 12 live classes on targeting, AI ads, tracking, scaling and profitability, applied to your own campaigns." |

## 2026-11-23: /privatemastermind program introduction made interactive

| Before | After |
|---|---|
| Centered heading and 2 paragraphs | Two-column layout: heading, intro, 6 / 12 / 14 stat tiles (weeks, live classes, resources) and an apply button, next to a clickable 6-week journey (week tabs, progress bar, each week's theme and classes, link to the full curriculum). Same copy, no new claims. |
- Section headings on /privatemastermind set to uppercase to match the rest of the site (font check).

## 2026-11-24: 12h monitor, /workers-comp-leads

Data: Search Console 28 days to 23 Nov. /workers-comp-leads 13 impressions, average position 23.4 (5 the previous run). New queries in striking distance: "how to find workers comp leads" 13.0, "lawyer workers comp leads" 13.0, "getting workers compensation leads" 17.0, "screened workers comp leads" 20.0; "workers comp leads" 23.0 -> 17.7. Page last changed 20 Nov; it is a target page and the data calls for the change.

| Before | After |
|---|---|
| 6 FAQs, none answering how lawyers find workers comp leads | New FAQ "How do lawyers find workers comp leads?" (FAQPage schema updated) |
| Qualification intro did not say leads are screened; no link to the workers comp article (unknown to Google) | Intro starts "Every lead is screened before intake" and links to /blog/how-to-get-workers-comp-leads |

## 2026-11-24: AEO and GEO plan (scalewithads.us part, weeks 1, 2 and 4)

7-day rule: /services, /facebook-ads-for-lawyers, /personal-injury-lead-generation, /mass-tort-leads, /exclusive-mva-leads, /workers-comp-leads and the homepage were edited on 23 or 24 Nov, so only titles, meta and FAQs were changed on them now. Answer boxes, "In short" lines, cost tables, "Key facts" blocks and "Updated" dates on those pages are scheduled for 1 Dec.

| Change | Page | Before | After |
|---|---|---|---|
| Brand description sentence (Organization and WebSite schema, llms.txt) | Sitewide | "done-for-you client acquisition agency ... 90-day double-revenue guarantee" | "Scale With Ads™ is a Meta ads agency that runs Facebook and Instagram campaigns for law firms and service businesses, including exclusive personal injury, MVA, mass tort and workers comp leads." |
| Organization knowsAbout | Sitewide | No mass tort or workers comp | Adds mass tort and workers compensation lead generation |
| robots.txt AI crawlers | Sitewide | Already allows GPTBot, OAI-SearchBot, PerplexityBot, Google-Extended, ClaudeBot and others | No change needed |
| llms.txt | /llms.txt | Old mastermind entry, roofing/HVAC/solar listed as verticals, no published legal results, 2 em dashes | Brand sentence, 6-week mastermind and coaching, dated legal results, new guide, sister-site verticals removed, 0 em dashes |
| FAQs "What is a mass tort lead?" and "How does mass tort lead generation work?" (steps) | /mass-tort-leads | 5 FAQs | 7 FAQs, schema matches |
| New guide with answer box, comparison table, 8 criteria and 5 FAQs | /blog/how-to-choose-a-legal-lead-generation-company | No page | Live; links to PI, MVA, mass tort, workers comp, lawyers and MVA cost pages |
| Table block for blog posts | Blog template | Not available | Available |
| Em dashes in visible text | Homepage and shared sections | 40+ across shared components | 0 on every page |
| Home title | / | 60 characters | 59 characters |

## 2026-11-25: SEO, AEO and GEO plan, week 1 (owner decisions on 25 Nov)

| Change | URL | Target keywords | Before | After |
|---|---|---|---|---|
| Homepage retitle | / | facebook advertising agency, facebook ads agency | "Facebook Ads Agency for Client Acquisition" | "Facebook Ads Agency for Personal Injury Law Firms"; description now leads with "Facebook advertising agency for personal injury law firms" |
| New pillar page | /personal-injury-marketing | personal injury lawyer marketing, personal injury marketing, PI law firm marketing, PI marketing agency, PI advertising | No page | 1,579 words: answer block, 4-part system, channel table, case types, process, proof, pricing model, compliance, 6 FAQs |
| New hub page | /law-firm-marketing | law firm marketing, lawyer marketing, attorney marketing, legal marketing agency, law firm advertising | No page | 1,480 words: answer block, funnel, channel table, practice areas, agency checklist, markets, proof, pricing model, 6 FAQs |
| New page | /legal-lead-generation | legal lead generation, lawyer leads, attorney leads, law firm leads, lead generation for lawyers | No page | 1,368 words: answer block, lead source table, qualified lead criteria, lead types, process, buyer questions, proof, pricing model, 6 FAQs |
| Sitemap, footer and llms.txt | Sitewide | | 26 sitemap URLs | 29 URLs; footer Services links to the 3 new pages; llms.txt has a Key facts block (who we serve, case types, pricing model, setup, compliance) |

Already done before this plan: /facebook-ads-for-roofing-companies 301 to roofingsystems.co (23 Nov), /metads 301 to /services. Kept by owner decision: /blog/vsl-script-structure and /blog/low-ticket-offer-funnel. Offer pages (/metalto, /paidpilot, /leadpilot, /medialibrary) already have clear titles and descriptions; kept indexed.

Blocked by the 7-day rule (scheduled): legal page upgrades (/personal-injury-lead-generation, /exclusive-mva-leads, /car-accident-leads, /workers-comp-leads, /mass-tort-leads, /facebook-ads-for-lawyers) and the /mvaleadgeneration 301 merge, on 1 Dec. Person schema bios need owner text. State bar rule links could not be verified from this environment (americanbar.org unreachable), so no rule is cited by number.

## 2026-11-25: SEO plan, batch 2 (owner asked to finish all work today, overriding the 3-pages-per-run and 7-day rules)

| Change | URL | Before | After |
|---|---|---|---|
| New page | /legal-intake | No page | 1,513 words, intake steps, speed to lead, CRM, metrics table, 6 FAQs |
| New page | /google-ads-for-lawyers | No page | 1,510 words, Google vs Facebook table, structure, PI PPC steps, mistakes, 6 FAQs; states no Google Ads results are published |
| New page | /best-personal-injury-lead-generation-companies | No page | 1,475 words, 4 provider types table, 8 criteria, when another model fits better, red flags, disclosure that SWA is one option |
| New blog post | /blog/how-much-do-personal-injury-leads-cost | No page | Answer block, published cost table, pricing models table, cost per signed case method, 5 FAQs |
| 301 merge | /mvaleadgeneration and /snipermethod | Separate page | 301 to /exclusive-mva-leads; removed from sitemap, nav, footer and llms.txt; links repointed |
| Upgrade | /exclusive-mva-leads | Title "Exclusive MVA Leads for Personal Injury Attorneys" | "Exclusive MVA Leads (Motor Vehicle Accident)"; In short answer, MVA qualification checklist (incl. statute of limitations), pricing model, published cost table |
| Upgrade | /personal-injury-lead-generation | Title "Personal Injury Leads From Facebook and Instagram" | "Personal Injury Leads and Lead Generation for Lawyers"; In short answer, qualification checklist, pricing model, cost table |
| Upgrade | /car-accident-leads | Title "...for Personal Injury Lawyers" | "Car Accident Leads for Personal Injury Attorneys"; In short answer, pricing model, cost table |
| Upgrade | /workers-comp-leads | 7 FAQs | "Workers Comp Leads for Attorneys"; In short answer (no published results), pricing model, 6 FAQs |
| Upgrade | /mass-tort-leads | 7 FAQs | "Mass Tort Leads and Mass Tort Marketing"; In short answer (no published results), pricing model, 6 FAQs. Active torts list not added: dates could not be verified |
| Upgrade | /facebook-ads-for-lawyers | Title "Facebook Ads for Lawyers That Bring Signed Cases" | "Facebook Ads for Lawyers and Law Firms"; In short answer, pricing model, cost table |

## 2026-11-25: City Page Plan (tier 1, verified sources only)

| URL | Words | Sources linked on the page |
|---|---|---|
| /law-firm-marketing/florida | 1,616 | Florida Bar advertising guidance pages (Rules 4-7.12, 4-7.13, 4-7.18, 4-7.19, 4-7.20), FLHSMV 2024 Traffic Crash Facts, Florida Bar roster (Oct 31, 2026) |
| /law-firm-marketing/miami-fl | 1,539 | Florida Bar guidance pages, FLHSMV 2024 report (Miami-Dade figures) |
| /law-firm-marketing/chicago-il | 1,623 | Illinois Rules of Professional Conduct 7.1 to 7.3 (illinoiscourts.gov), IDOT 2024 Crash Facts and 2020 to 2024 Trends, ARDC 2025 Annual Report highlights |
| /law-firm-marketing/los-angeles-ca | 1,600 | California Rules of Professional Conduct Chapter 7 (calbar.ca.gov). No local statistics: CA crash and BLS sources blocked automated access |
| /law-firm-marketing/philadelphia-pa | 1,572 | Pennsylvania Rules of Professional Conduct 7.1 to 7.3 and the Disciplinary Board 2025 Annual Report (attorney counts). No crash data: PennDOT redirects to a blocked host |

All city pages: Service schema with areaServed, FAQPage, BreadcrumbList, no LocalBusiness, proof labeled national, no em dashes, 68 percent or more unique vs sibling pages. Hub /law-firm-marketing and the homepage law firm section ("Markets we serve") link to every page.

Not built (sources could not be verified today): /law-firm-marketing/texas and /law-firm-marketing/dallas-tx (texasbar.com returned 503 all day; TxDOT crash data is verified and saved), /law-firm-marketing/new-york-ny (nycourts.gov blocks automated access, so the New York advertising rules could not be read). BLS workplace injury data could not be read for any state (bls.gov blocks automated access).

## 2026-11-26: Two-day SEO, AEO, GEO and technical round

| Change | Before | After |
|---|---|---|
| Clean slugs (301 from old) | /metalto, /paidpilot, /leadpilot, /medialibrary, /privatemastermind, /privatemastermind/coaching, /features | /low-ticket-funnel-case-study, /paid-pilot, /lead-pilot, /media-library, /private-mastermind, /meta-ads-coaching, /tracking-and-attribution; 63 internal links, sitemap and llms.txt updated; /portfolio now points to /media-library |
| Titles | Mixed "Scale With Ads™" suffix; /features 63 chars; /leadpilot 61 chars; blog title about funnels | One "| Scale With Ads" suffix, all titles 60 chars or fewer; blog "Legal Marketing and Meta Ads Blog"; about "About Scale With Ads: Meta Ads Agency for Law Firms"; coaching "1-on-1 Meta Ads Coaching" |
| Descriptions | Blog and media library described funnels and roofing; tracking page generic | Lane-correct descriptions, all 160 chars or fewer |
| 404 page | Default Next.js 404 with the homepage description | Custom "Page Not Found" page, noindex, links to key pages |
| /portfolio (old duplicate page) | Indexable, no canonical | noindex, canonical to /media-library (URL still 301s) |
| /about (GEO entity page) | No facts, no FAQ, no schema | "What is Scale With Ads?" answer, 8 key facts (who we serve, case types, pricing model, setup, dated results, leadership, compliance), 6 FAQs, AboutPage + FAQPage schema |
| AEO answer blocks | None on /services or /work | "What does a Meta ads agency do?" and "What results has Scale With Ads published?" |
| Thin pages | /tracking-and-attribution 236 words, /meta-ads-coaching 286 words | Answer block and 5 FAQs each (387 and 413 words), FAQPage schema |
| Hidden interests post | No law firm FAQ | FAQ "Can law firms use hidden Facebook interests in their ads?", updated date 26 Nov |
| llms.txt | No date, old slugs | Last updated date, link to the About facts, new slugs |
| Performance | Physics animation in the closing section started on page load (home TBT 3,700 ms, perf 52; PI marketing TBT 1,840 ms, perf 63) | Starts only when scrolled near (home TBT 1,670 ms, perf 61; PI marketing TBT 420 ms, perf 81). Lighthouse SEO 100 on both |

## 2026-11-26: Personal injury Facebook ads mastermind page (owner request)

| Change | Before | After |
|---|---|---|
| New page /private-mastermind/personal-injury-facebook-ads | No page (the old /mvaleadgeneration Sniper Method page was merged into /exclusive-mva-leads on 25 Nov) | Same structure as qualifiedleadsx.com/mastermind/personal-injury-facebook-ads in the Scale With Ads design: headline, 1h 33m Vimeo mastermind (loads on click), answer block, 6 lessons, why it matters, SWA's own published legal results, training videos, testimonials, 7 FAQs, lead form. Course + VideoObject + FAQPage + BreadcrumbList schema. Title "Personal Injury Facebook Ads: Sniper Method Mastermind" |
| 301s | /mvaleadgeneration and /snipermethod to /exclusive-mva-leads | Both now 301 to the new mastermind page (same content as the original) |
| Navigation | No link | Mastermind menu, footer, sitemap and llms.txt link to the new page |

## 2026-11-29: Conflicts fixed, landing pages deepened, daily blog started (owner dropped the 7-day rule)

| Change | Page | Before | After |
|---|---|---|---|
| Keyword conflict | /blog/how-to-get-workers-comp-leads | Primary keyword "workers comp leads", first FAQ "What are workers' comp leads?", competed with /workers-comp-leads ("workers comp leads" fell 17.0 to 28.7) | Targets "how to get workers comp leads"; first paragraph links to /workers-comp-leads; first FAQ "How do attorneys get workers' comp leads?" |
| Keyword conflict | /blog/how-to-choose-a-legal-lead-generation-company | Description and proof callout named MVA; showed for "mva leads for attorneys" (10.8 to 31.1) | MVA wording removed from the description and callout; one anchor link to /exclusive-mva-leads kept |
| Key facts block + guide section | /facebook-ads-for-lawyers | 1,383 words | 1,774 words; "Can lawyers advertise on Facebook?" with 4 verified state examples |
| Key facts block + guide section | /car-accident-leads | 1,395 words | 1,773 words; "Should you buy car accident leads or build your own?" |
| Key facts block + guide section | /workers-comp-leads | 1,104 words | 1,415 words; "How to find workers comp leads" |
| Key facts block + guide section | /mass-tort-leads | 1,228 words | 1,547 words; "How mass tort marketing and advertising work" |
| Key facts block + guide section | /exclusive-mva-leads | 1,677 words | 2,027 words; "MVA leads for attorneys: what to check before you pay" |
| Key facts block + guide section | /personal-injury-lead-generation | 1,491 words | 1,827 words; "Pay per lead vs your own PI campaigns" |
| New section + FAQ | /google-ads-for-lawyers | 1,510 words | 1,660 words; "Google Ads management for lawyers", FAQ on Google AdWords |
| New section | /legal-lead-generation | 1,399 words | 1,599 words; "Legal pay per lead vs owning your lead source" |
| New article (day 1 of the daily calendar) | /blog/can-lawyers-advertise-on-facebook | No page | 1,367 words, 4-state rules table with official source links, launch checklist, 5 FAQs |
| Daily blog calendar | docs/blog-calendar.md | None | 30 topics, one per day to 28 Dec, with rules and the indexing routine |
| External links in articles | Blog template | Opened in the same tab | Open in a new tab |

- 2026-11-30: daily blog day 2, /blog/facebook-ads-for-personal-injury-lawyers ("how to run facebook ads for personal injury lawyers", links to /facebook-ads-for-lawyers). Retitled as a how-to so it does not compete with the service page.

## 2026-11-30: 6 new pages, technical fixes, llms-full.txt (7-day rule back in force)

Every existing on-lane page except one article was edited between 25 and 29 Nov, so only that article was upgraded. Bug fixes are exempt from the rule.

| Change | Page | Before | After |
|---|---|---|---|
| New page | /truck-accident-leads | No page | "truck accident leads": answer block, who it is for, 6 steps, screening, comparison, pricing model, 6 FAQs, Service + FAQPage + BreadcrumbList + WebPage schema, visible "Last updated" |
| New page | /motorcycle-accident-leads | No page | "motorcycle accident leads", same standard |
| New page | /slip-and-fall-leads | No page | "slip and fall leads", same standard |
| New page | /pay-per-lead-for-attorneys | No page | "pay per lead for attorneys": 4 pricing models compared, states that we do not sell per lead |
| New page | /facebook-ads-vs-google-ads-for-lawyers | No page | "facebook ads vs google ads for lawyers": side by side table, how to choose |
| New page | /cost-per-signed-case-calculator | No page | Working calculator, formula, worked example, how to improve, WebApplication schema |
| Upgrade | /blog/how-much-do-mva-leads-cost | Last edited 23 Nov; description 158 chars; numbers in a list | Opening question and direct answer, results table, 5 FAQs of 40 to 80 words, link to the calculator, description 144 chars, updated date 30 Nov |
| Bug fix: FAQ answers | All pages with an FAQ accordion | Only the first answer was in the page HTML; the rest appeared after a click, so crawlers could not read them | Every answer is in the HTML (closed ones are hidden until clicked) |
| Bug fix: dashes | 15 files | 36 en dashes in visible text | 0 en dashes and 0 em dashes on every built page |
| Bug fix: alt text | Video player cover image | Empty alt | Alt text from the video title |
| Sitemap | /sitemap.xml | Hand-written dates | lastmod taken from the real last change of each page; 46 URLs |
| llms-full.txt | /llms-full.txt | Did not exist | Clean text of all 46 sitemap pages, rebuilt on every deploy |
| llms.txt, footer | Site-wide | No links to the new pages | 6 new pages linked from the footer and llms.txt |
| Blog calendar | docs/blog-calendar.md | 5 topics overlapped the new pages | Replaced with how-to topics that link to the new pages |

## 2026-12-02: High-volume keyword plan, stage 1 and 2 (plan of 2 Dec)

Pages changed in the last 7 days were left alone: /services (26 Nov, due 3 Dec) and /google-ads-for-lawyers (29 Nov, due 6 Dec). Homepage H1, family law page and the review pages wait for owner decisions.

| Change | Page | Before | After |
|---|---|---|---|
| Retarget | /personal-injury-marketing | Title "Personal Injury Marketing for Law Firms", H1 "Personal Injury Marketing", FAQ answers under 40 words, no date (last edit 25 Nov) | Main keyword "personal injury lawyer marketing" in title, H1, answer and first FAQ; "personal injury marketing" kept as an H2; 6 FAQs of 48 to 53 words; "Last updated" date; breadcrumb under Law Firm Marketing |
| New page | /law-firm-digital-marketing | No page | "law firm digital marketing"; H2s for "digital marketing for law firms" and "digital marketing for lawyers"; 6 channels table, 6 steps, where to start, measurement, agency vs in-house, 6 FAQs |
| New page | /law-firm-advertising | No page | "law firm advertising"; 7 channels table, 6 steps, common advertising rules, costs, own ads vs buying leads, 6 FAQs |
| New guide | /blog/what-is-a-mass-tort | No page | "mass tort"; class action comparison, court process, 5 FAQs |
| New guide | /blog/intake-specialist | No page | "intake specialist"; duties, skills table, first call checklist, 4 measures, 5 FAQs |
| New guide | /blog/law-firm-branding | No page | "law firm branding"; 7 parts table, 8 steps, 5 FAQs |
| New guide | /blog/best-law-firm-websites | No page | "best law firm websites"; 12 features, page checklist, website vs landing page, 5 FAQs. No outside sites ranked |
| New guide | /blog/law-firm-names | No page | "law firm names"; 5 styles, Model Rule 7.1 points, 8 steps, 5 FAQs. No real firm names listed |
| Descriptions over 155 | 7 pages | 156 to 160 characters | All 155 or fewer (wording trimmed only) |
| Internal links | /law-firm-marketing hub, footer, llms.txt | No links to the new pages | Hub, footer on every page and llms.txt link to both new service pages; each guide links to two service pages |

## 2026-12-03: /meta-ads-coaching removed (owner request)

| Change | Before | After |
|---|---|---|
| Page removed | /meta-ads-coaching (1-on-1 Meta Ads coaching) | Page deleted; 301 to /private-mastermind |
| Old URL | /privatemastermind/coaching 301 to /meta-ads-coaching | 301 straight to /private-mastermind (no chain) |
| Links | Mastermind menu, footer, sitemap and llms.txt linked the page | All removed |

## 2026-12-03: Footer shortened, Services menu grouped (owner request)

| Change | Before | After |
|---|---|---|
| Footer Services column | 26 links in one long list | 8 links: main services, calculator and All Services |
| Header Services menu | 4 links | Grouped menu with 3 columns (Marketing, Case Leads, Guides and Tools), 23 links; on mobile it opens with a toggle |
| Crawlability | Header dropdowns only existed in the page after a hover | Dropdown links are in the page HTML (hidden until opened), so every page keeps its site-wide internal link |

## 2026-12-04: Agent readiness (technical, no page copy changed)

| Change | Where | How to validate |
|---|---|---|
| Markdown copy of every page (`/path.md`, `/index.md`), served on the same URL for `Accept: text/markdown`; `<link rel="alternate" type="text/markdown">` in each head; .md files are noindex | All pages | `curl -H "Accept: text/markdown" https://www.scalewithads.us/` |
| Link headers on HTML: llms.txt (describedby), MCP server card, Markdown alternate on the homepage | All pages | `curl -I https://www.scalewithads.us/` |
| Read-only MCP server at /mcp (4 tools: get_business_info, list_pages, read_page, search_site) and server card at /.well-known/mcp/server-card.json | Site | POST initialize to /mcp |
| WebMCP: the same 4 tools registered with navigator.modelContext; lead form marked with toolname request_strategy_call (no auto-submit) | All pages, lead forms | Browser with WebMCP |
| Content-Signal line in robots.txt (search=yes, ai-input=yes, ai-train=yes) | robots.txt | Fetch robots.txt |
| Organization schema: telephone (published WhatsApp number) and areaServed US. No address added: none is published | Sitewide JSON-LD | Rich Results Test |
| Homepage HTML trimmed from 573 KB to 395 KB: the second copy of each logo and result marquee now loads in the browser only | / | Page size |

## 2026-12-06: Official social profiles (owner supplied)

| Change | Where | Before | After |
|---|---|---|---|
| Organization sameAs | Sitewide JSON-LD | One Facebook group link | Facebook page, LinkedIn, Instagram, YouTube and the Scale With Ads Facebook community |
| Footer Community column | Every page | FB Group (old group) and WhatsApp | FB Group (Scale With Ads community), Facebook, LinkedIn, Instagram, YouTube and WhatsApp |
| Community join button | Homepage community section | Old Facebook group | Scale With Ads Facebook community |
| llms.txt and agent facts | AI files | No profiles | "Official profiles" list |

## 2026-12-06: Claude SEO audit fixes (technical, schema, links, titles)

| Change | Where | Before | After |
|---|---|---|---|
| One keyword H1 on the homepage | / | Visible H1 "Double Your Revenue Within The Next 90 Days" (no keyword) | H1 "Facebook Ads Agency for Personal Injury Law Firms"; offer headline kept as styled text, looks the same |
| Duplicate Link header | All HTML pages | Link header could be sent twice after a rewrite | One combined `Header set Link` |
| WebPage type schema plus breadcrumbs | /contact (ContactPage), /about (AboutPage), /services (WebPage), /work and /private-mastermind (CollectionPage) | No page level node | Node linked to the site and organization ids |
| Titles and descriptions | /facebook-ads-for-lawyers, /google-ads-for-lawyers, /legal-lead-generation, /mass-tort-leads | Older titles | Keyword first titles, factual descriptions |
| New sections | /google-ads-for-lawyers | No cost question or LSA comparison | "Is Google Ads worth it for law firms?" and "Google search ads vs Local Services Ads" with table |
| New sections | /legal-lead-generation | No cost per case or fit section | "Cost per lead vs cost per signed case" table with calculator link; "Who this is not for" |
| Contextual links to unindexed pages | /facebook-ads-for-lawyers, /google-ads-for-lawyers, /legal-lead-generation, /mass-tort-leads | No in-text link | Links to /tracking-and-attribution, /legal-intake, /best-personal-injury-lead-generation-companies |
| City cross-links | 5 law firm marketing city pages | Each city isolated | "Law firm marketing in other areas" links |
| Reading time | Blog | FAQ text not counted | FAQ text counted |

## 2026-12-07: Layout bugs fixed, law firms hub page (owner request)

| Change | Where | Before | After |
|---|---|---|---|
| Sticky sections broken (body overflow-x hidden made the body a scroll container) | Team, process steps, training header, all sticky blocks | Sections scrolled away; team section showed a blank screen | body overflow-x clip; sticky blocks pin again |
| Services menu closed before the pointer reached it | Header on every page | Menu vanished when moving down from the pill | 250 ms close delay, Escape closes, menu closes on click |
| Team cards cut off on phones | Homepage team section | Final spread wider than the screen | Tighter fan below 768 px |
| Training cards lagged while scrolling | Homepage training library | CSS transition fought the scroll animation | Transition removed |
| Legal leads band removed | Homepage | "Lead generation for law firms" cards and market links | Removed; content moved to /law-firms |
| New hub page | /law-firms | No page | "Meta Ads Agency for Law Firms": answer block, facts at a glance, 33 linked pages in 4 groups (services, case leads, markets, guides and tools), order of work, vendor vs agency table, 3 published results, 6 FAQs, lead form. CollectionPage, ItemList, FAQPage, BreadcrumbList schema. Linked from the Services menu, footer, sitemap and llms.txt |

## 2026-12-09: International phase 1, five country pages (owner request)

| Change | Page | Target keyword | Notes |
|---|---|---|---|
| New country page | /law-firm-marketing/uk | law firm marketing uk | SRA Code 8.8 and 8.9, December 2024 warning notice, LASPO referral fee ban (management fee, no per-lead price), SRA badge, CAP Code. SRA, DfT and OIC figures |
| New country page | /law-firm-marketing/australia | law firm marketing australia | ASCR rule 36, NSW and Queensland personal injury advertising limits, Australian Consumer Law. National Profile of Solicitors 2024 figures |
| New country page | /law-firm-marketing/canada | law firm marketing canada | FLSC Model Code, LSO and LSBC marketing rules. FLSC 2025 and Transport Canada 2023 figures |
| New country page (English) | /law-firm-marketing/germany | law firm marketing germany | BRAO 43b, BORA 6 and 7, RVG fee rules. BRAK 2026 and Destatis 2025 figures |
| New country page, general (no personal injury claims) | /law-firm-marketing/uae | law firm marketing uae | Media Regulation Decree-Law 55 of 2023, TDRA, DIFC Courts code of conduct. Each firm checks its own conduct rules; onshore legal profession rules not summarised (sources not reachable) |
| Shared | All 5 | | Results labelled as US campaigns; pricing without per-lead price; "Law firm marketing in other countries" cross-links; /law-firms hub International group; sitemap; llms.txt |

## 2026-12-09: SEO Fix Plan of 9 Dec (owner asked to implement all of it now)

Search Console baseline (1 Nov to 9 Dec 2026): 5 clicks, 2,813 impressions, average position 56.7.

| Change | Page | Target keyword | Before | After |
|---|---|---|---|---|
| Title and description | /law-firm-marketing | law firm marketing, lawyer marketing agency | "Law Firm Marketing Agency for PI Firms" | "Law Firm Marketing Agency for Personal Injury Firms" |
| Title and description | /personal-injury-marketing | personal injury marketing agency | "Personal Injury Lawyer Marketing" | "Personal Injury Marketing Agency for Lawyers" |
| 3 FAQs from the brief (40 to 60 words, FAQPage schema) | /mass-tort-leads | mass tort leads | No cost, exclusivity or states FAQ | "How much do mass tort leads cost?", "Are the mass tort leads exclusive?", "Which states do you cover?" No cost figures invented |
| Car accident and MVA section | /personal-injury-lead-generation | personal injury leads | Car and MVA only mentioned in passing | Section with the published MVA results and links to /car-accident-leads, /exclusive-mva-leads and the MVA cost article |

Checked, no change needed: every roofing query in Search Console comes from old roofing URLs that already 301 to Roofing Systems; the sitemap holds 58 URLs, all 200, read by Google today with 0 errors; no broken internal links; every money page has 59 or more internal links.

Not followed from the plan, to avoid keyword cannibalisation: "facebook ads for lawyers" and "facebook ads for law firms" stay on /facebook-ads-for-lawyers, not the home page; "law firm advertising" stays on /law-firm-advertising; "car accident leads" stays on /car-accident-leads. /mass-tort-leads already existed, so it was extended, not rebuilt.

## 2026-12-10: Business email added, form leads emailed (owner request)

| Change | Where | Before | After |
|---|---|---|---|
| Business email hello@scalewithads.us | Footer on every page, contact page, form error message, Organization schema (email and contactPoint), AI guide file and agent facts | No email published (old unused config had a wrong .com address) | Email shown and linked everywhere |
| Form submissions emailed | Every lead form (contact page and all service pages) | Server had no mail settings, so leads were only saved to a private log | Every lead is emailed to hello@scalewithads.us (reply goes straight to the lead), and still saved to the log |

## 2026-12-10: Google Analytics 4 installed (owner supplied)

| Change | Where | Before | After |
|---|---|---|---|
| GA4 tag G-BM6JX1VG9F (property 568937958) | Every page | Tag code present but no ID, so GA4 never loaded | GA4 loads on every page; existing events (generate_lead, book_call_click, whatsapp_click, booking_calendar_interact) now reach GA4, plus new email_click |

## 2026-12-11: Location pages round 2 (owner asked for a full week of city work)

14 new location pages, each with that area's lawyer advertising rules and official crash and attorney data, sources linked on the page. Nothing estimated; where an official source could not be reached, the fact was left out.

| Page | Target keyword | Main sources |
|---|---|---|
| /law-firm-marketing/texas | law firm marketing texas | Texas Disciplinary Rules Part VII (March 2025), State Bar ad review, TxDOT 2025, State Bar 2025-26 profiles |
| /law-firm-marketing/houston-tx | law firm marketing houston | TxDOT 2025 Harris County, State Bar Harris County profile |
| /law-firm-marketing/dallas-tx | law firm marketing dallas | TxDOT 2025 Dallas County, State Bar Dallas County profile and density table |
| /law-firm-marketing/san-antonio-tx | law firm marketing san antonio | TxDOT 2025 Bexar County incl. distracted driving, State Bar Bexar County profile |
| /law-firm-marketing/california | law firm marketing california | California Rules 7.1 to 7.5 comments, Formal Opinion 2012-186, OTS Highway Safety Plan 2027 to 2029 |
| /law-firm-marketing/san-diego-ca | law firm marketing san diego | OTS 2023 crash rankings (motorcycle rank 1 of 58) |
| /law-firm-marketing/orlando-fl | law firm marketing orlando | Florida Bar Rules 4-7.12 to 4-7.20, FLHSMV 2024 Orange County |
| /law-firm-marketing/tampa-fl | law firm marketing tampa | Florida Bar Rules 4-7.14, 4-7.18, 4-7.22, filing fee policy, FLHSMV 2024 Hillsborough County |
| /law-firm-marketing/pittsburgh-pa | law firm marketing pittsburgh | Pennsylvania Rule 7.2 and 7.3 comments, Disciplinary Board 2025 Annual Report |
| /law-firm-marketing/uk/london | law firm marketing london | SRA Code 8.7 and 8.9, Transparency Rules, high-volume claims page, LASPO, DfT 2025 final results |
| /law-firm-marketing/uk/manchester | law firm marketing manchester | Same SRA rules, DfT 2025 Greater Manchester and borough tables |
| /law-firm-marketing/australia/sydney | law firm marketing sydney | ASCR Rule 36, NSW specialist accreditation, Uniform Law ss 174 and 178, Law Society of NSW statistics |
| /law-firm-marketing/canada/toronto | law firm marketing toronto | LSO Rules 4.2-1 commentary, 3.6-2, 3.6-2.2, 4.3-1, LSO Annual Report 2025, Transport Canada 2024 |
| /law-firm-marketing/canada/vancouver | law firm marketing vancouver | LSBC Rules 8-2 to 8-4, Code 3.6-7, 4.2, 4.3, LSBC Annual Report 2025, Transport Canada 2024 |

Linking: single location list now drives the /law-firms hub (US and international groups), the "other areas" links on every US city page, and country to city links. Added up and down links on /law-firm-marketing, Florida, Los Angeles, Philadelphia, UK, Australia and Canada. Sitemap and llms.txt updated.

Researched but not built (official sources blocked or too thin): New York City (nycourts.gov rules text unreachable), Melbourne (Victorian regulator unreachable). Pittsburgh shows attorney data only; Allegheny crash data from PennDOT was unreachable.

Found for later (7-day rule, not changed today): Canada page Transport Canada figures are now revised (2023: 2,000 deaths) and 2024 is out (2,050 deaths); UK page uses 2024 DfT figures, 2025 final results now published; Florida page Bar member count (98,623) now 98,848.

## 2026-12-15: Location pages round 3 (4 new pages)

4 new location pages built from the same official sources as round 2 (TxDOT 2025, State Bar of Texas 2025-26 county profiles, FLHSMV 2024 Traffic Crash Facts, Florida Bar ethics and advertising guidance). Nothing estimated.

| Page | Target keyword | Main facts |
|---|---|---|
| /law-firm-marketing/austin-tx | law firm marketing austin | Travis County 15,939 crashes, 143 deaths, 493 serious injuries; City of Austin 11,032 crashes; 11,667 attorneys, 1 to 119 residents |
| /law-firm-marketing/fort-worth-tx | law firm marketing fort worth | Tarrant County 30,433 crashes, 190 deaths, 1,076 serious injuries, 2,183 commercial vehicle crashes; City of Fort Worth 15,680 crashes; 5,986 attorneys, 1 to 376 residents |
| /law-firm-marketing/jacksonville-fl | law firm marketing jacksonville | Duval County 23,013 crashes, 15,480 injuries, 153 deaths, 2,797 commercial vehicle crashes, 479 motorcycle crashes |
| /law-firm-marketing/fort-lauderdale-fl | law firm marketing fort lauderdale | Broward County 38,338 crashes (second highest county in Florida), 23,115 injuries, 235 deaths, 4,551 commercial vehicle crashes, 1,008 bicyclist crashes (up 13.26%) |

Linking: added to the shared location list (feeds the /law-firms hub and the "other areas" links on every US city page), sitemap and llms.txt. Miami page links to Fort Lauderdale. Links from the Texas, Florida, Houston, Dallas, Orlando, Tampa and /law-firm-marketing page copy wait for the 7-day rule (after 18 Dec).

## 2026-12-16: Lead forms added where there were none (owner: "no leads, do work on it")

GA4, 10 to 15 Dec: 27 sessions in total (21 direct, 4 AI assistant, 2 organic search), 0 key events. Lead endpoint tested: it accepts submissions and rejects empty ones, so the form works. The main problem is traffic, plus pages with no form.

| Change | Pages | Before | After |
|---|---|---|---|
| Lead form band (same form, same email delivery and generate_lead event) | /personal-injury-lead-generation | No form on the page, only links to /contact | Form before the related links |
| Same band | 11 legal blog posts (category Legal Marketing or Legal Intake) | No form, only links to /contact | Form after the article |

Not changed: home page (books calls through the calendar), prices, offers, tracking code. 3 non-legal blog posts left as they are.

## 2026-12-16: Floating call, email and WhatsApp buttons (owner request)

| Change | Where | Before | After |
|---|---|---|---|
| Floating contact buttons | Every page, bottom right | WhatsApp button only | Call (+91 82877 82334), email (hello@scalewithads.us) and WhatsApp, stacked |
| New GA4 event call_click | Every page | tel: links not tracked | Clicks on the call button sent as call_click (email_click and whatsapp_click already tracked) |

## 2026-12-17: Technical SEO fixes from the full audit (owner request: "fix all")

| Change | Pages | Before | After |
|---|---|---|---|
| Main menu focused on law firms | Every page | Menu linked Shorts & Videos, $847K LTO Funnel, Paid Pilot, Lead Pilot DFY | Menu: Home, Results, Blog, Mastermind (PI first), Services. Those pages stay live and linked in the footer |
| Homepage client photos hosted on this site | / | 17 images loaded from another domain | Local WebP, 480 px, lazy loaded |
| Team photos, nav logo, proof screenshot compressed | Every page, /lead-pilot, mastermind pages | JPEG 75 to 293 KB, logo PNG 159 KB, proof PNG 6.9 MB | WebP 17 to 43 KB, logo WebP 8 KB, proof JPEG 1.3 MB |
| Lazy loading on below-the-fold images | Homepage sections | Some images loaded eagerly | loading="lazy" |
| Titles shortened to 60 characters or less | /law-firm-marketing, /germany, /canada, /uae, /law-firms, /personal-injury-marketing | 61 to 68 characters | 49 to 56 characters |
| Meta descriptions shortened | 21 location pages | 161 to 183 characters | 133 to 151 characters |
| /blog heading and order | /blog | H1 "Meta Ads & Funnel strategy blog", non-legal posts first | H1 "Legal Marketing & Meta Ads blog", legal posts first |
| Blog author box names the founders | Blog posts | "Scale With Ads Team" only | Team led by founder Vaishali Kapoor and co-founder Gaurav Kapoor; schema author linked to the Organization entity |
| Internal links | /law-firm-marketing hub, all country and international city pages | Hub missed Austin, Fort Worth, Jacksonville, Fort Lauderdale and all international pages; international pages had 2 to 7 inlinks | Hub links every US and international page; country and city pages link every international page |
| .html URLs redirect | /index.html, /law-firms.html and similar | 200 duplicates | 301 to the clean URL |
| Next.js .txt data files | e.g. /law-firm-marketing.txt | Indexable | X-Robots-Tag noindex (robots.txt, llms.txt, llms-full.txt and the IndexNow key are excluded) |

Not changed: prices, offers, tracking, legal pages. Left for the owner: Search Console connection, backlinks, business address, cannibalization merges (need Search Console data), making the GitHub repo private, the http to https first hop (Hostinger force-HTTPS setting).

## 2026-12-17 (round 2): Search Console driven on-page fixes (owner request)

Data: Search Console 15 Nov to 14 Dec 2026. All 10 inspected key pages are "Submitted and indexed"; 68 of 76 sitemap pages have impressions. Personal injury city queries rank better than generic ones (personal injury marketing tampa 9.8, pittsburgh 14.7 vs law firm marketing chicago 75, miami 44).

| Change | Pages | Before | After |
|---|---|---|---|
| Titles and H1 lead with "Personal Injury Law Firm Marketing" | 18 US state and city pages | "Law Firm Marketing in Tampa, FL \| Scale With Ads" | "Personal Injury Law Firm Marketing in Tampa, FL" (43 to 57 characters) |
| Western Pennsylvania wording in service area section | /law-firm-marketing/pittsburgh-pa | "Areas we serve around Pittsburgh" | "Areas we serve in Western Pennsylvania" (query "lawyer marketing western pa", 16 impressions, position 22) |
| Heading order fixed | /, /services, /tracking-and-attribution | H1 to H4 and H2 to H4 jumps | Client names as text, sub-cards H3, feature cards H2 |
| H1 matches the page topic | /tracking-and-attribution | "SCALEWITHADS OS FEATURES" | "Meta Ads Tracking and Attribution" |
| Lead form band added | /about, /tracking-and-attribution | No form | Same form, email delivery and generate_lead event as other pages |

Not changed: international page titles (solicitor and lawyer audiences), prices, offers, tracking, homepage calendar booking.

## 2026-12-17 (round 3): Attorney advertising rules guide (owner request)

| Change | Pages | Before | After |
|---|---|---|---|
| New guide: attorney advertising rules in Texas, Florida, California, Illinois and Pennsylvania | /blog/attorney-advertising-rules | No page for "attorney advertising rules" (Google suggests state variants for TX, CA, FL, IL) | All channels, two comparison tables, per state sections with official source links, checklist, 5 FAQs (visible and in FAQPage) |
| Cross-link from the Facebook rules post | /blog/can-lawyers-advertise-on-facebook | Callout linked nowhere | Callout links the new guide (link only, no other edits) |

Facts are taken only from the official rules already cited on the Texas, Florida, California, Chicago and Philadelphia pages, plus Florida Rule 4-7.22 (qualifying providers). Not legal advice note on the page.

## 2026-12-17 (round 4): Parent company and Google Business Profile (owner request)

| Change | Pages | Before | After |
|---|---|---|---|
| Parent company in Organization schema | Every page | No parent company | parentOrganization: Vaishali Media Productions LLC (VMPL), Rajouri Garden, New Delhi, IN, with hasMap and sameAs pointing to its Google Business Profile |
| Footer link to the Google Business Profile | Every page | No link | "Google Business Profile" in the footer community column |

Street address and postal code were not supplied, so they are not in the schema (TO CONFIRM). The footer copyright line ("ScaleWithAds Inc.") was not changed; legal wording is for the owner to confirm.

## 2026-12-18: Top service keywords from Search Console (owner request)

Data: Search Console 18 Nov to 15 Dec 2026, queries with 8+ impressions. Roofing queries excluded (not this site's lane). /personal-injury-marketing and /personal-injury-lead-generation not touched (changed 16 and 17 Dec, 7-day rule).

| Change | Page | Before | After | Query evidence |
|---|---|---|---|---|
| Title, description, H1 cover lawyers, law firms and attorneys | /facebook-ads-for-lawyers | "Facebook Ads for Lawyers: Screened Case Leads" | "Facebook Ads for Lawyers and Law Firms: Attorney Meta Ads" | facebook ads for lawyers 149 imp pos 82; for law firms 81 pos 80; attorney facebook ads 71 pos 82 |
| 2 FAQs (effectiveness, mass tort Facebook advertising), links to the rules guide and mass tort page | /facebook-ads-for-lawyers | 6 FAQs | 8 FAQs | is facebook advertising effective for lawyers 20 imp; plaintiff law firms mass tort facebook advertising 45 imp |
| Title adds law firms | /google-ads-for-lawyers | "Google Ads for Lawyers: PPC Built Around Signed Cases" | "Google Ads for Lawyers and Law Firms: PPC for Signed Cases" | google ads for lawyers 136 imp pos 58; for law firms 33 pos 74 |
| Title adds Facebook advertising, 1 FAQ | /mass-tort-leads | "Mass Tort Leads: Screened to Your Case Criteria" | "Mass Tort Leads and Facebook Advertising for Law Firms" | facebook advertising for mass torts pos 52; mass tort lead generation 24 imp |
| Title targets law firm lead generation | /legal-lead-generation | "Legal Lead Generation: Exclusive, Screened Attorney Leads" | "Legal Lead Generation for Law Firms: Exclusive Leads" | legal lead generation pos 50; law firm lead generation pos 74 |
| Title adds auto accident | /car-accident-leads | "Car Accident Leads for Personal Injury Attorneys" | "Car Accident and Auto Accident Leads for Attorneys" | auto accident leads 12 imp pos 59 |
| Link to the attorney advertising rules guide | /law-firm-advertising | Linked the Facebook rules post only | Links both guides | law firm advertising 53 imp pos 49 |

Recheck 15 Jan 2027 against these positions.

## 2026-12-18 (round 2): Deeper content on the 6 top service pages (owner request, overrides 7-day rule)

Why: these pages rank 49 to 87 for their main queries. The top results (Clio, WebFX, MyCase, FindLaw, Ruler) are step-by-step guides, so each page gained one practical section. No new metrics; only published results and official rules are used.

| Change | Page |
|---|---|
| New section: how to set up Facebook ads for a law firm, 7 steps (objective, Instant Form vs Higher intent vs landing page, screening, targeting after Meta's 2022 sensitive-targeting removal, rules, follow-up, signed cases) | /facebook-ads-for-lawyers |
| New section: Google Ads keyword groups for a PI firm (hire now, case type plus area, research, waste) | /google-ads-for-lawyers |
| New section: what makes a good personal injury lead, with lead source models | /personal-injury-lead-generation |
| New section: law firm advertising rules in five states (table) | /law-firm-advertising |
| New section: mass tort Facebook ads and Meta's personal attributes and health targeting rules | /mass-tort-leads |
| Title "Personal Injury Law Firm Marketing and Advertising" (was "Personal Injury Marketing Agency \| Scale With Ads"); new 90-day plan section | /personal-injury-marketing |
| Related pages on all 18 US city and state pages now link Google Ads for lawyers, law firm advertising and the attorney advertising rules guide | /law-firm-marketing/* (US only) |

## 2026-12-18 (round 3): Supporting guide for law firm advertising (owner request)

| Change | Page | Evidence |
|---|---|---|
| New guide: 7 law firm ad templates (Facebook, Google, retargeting) and a table of attorney ad mistakes mapped to the rules | /blog/law-firm-advertising-examples | Google suggests "law firm advertising examples", "lawyer advertising examples" and "unethical attorney advertising examples" |
| Link to the new guide | /law-firm-advertising | Supports the "law firm advertising" page (53 impressions, position 49) |

Templates are clearly marked as written for the guide, not client ads. Rule references come only from sources already cited on the site.

## 2026-12-21: WhatsApp button and click counter (owner request)

| Change | Where |
|---|---|
| Full-width "Or chat on WhatsApp" button under every lead form (was a small text link) | All pages with the lead form: city, state and country pages, service and industry pages, blog posts |
| Floating WhatsApp button tagged so clicks can be told apart | All pages |
| GA4 event whatsapp_click now carries button_location (floating, form, footer, link) | All pages |
| Server click counter: /api/wa logs each human click (page and button), skips bots, sends a daily summary email; optional private stats page behind a key | Hostinger /api |

No prices, offers or copy changed. Click log files are blocked from public access.

## 2026-12-23: US phone number added (owner request)

| Change | Where |
|---|---|
| Floating call button now calls +1 (331) 284-3670 (was the India number) | All pages |
| "US: +1 (331) 284-3670" call link in the footer | All pages |
| "Call +1 (331) 284-3670" link under every lead form, and in the form error message | All pages with the lead form |
| US number added to the contact page text | /contact |
| Organization schema telephone and sales contact point use the US number; India number kept as the WhatsApp contact point | All pages |

WhatsApp stays on +91 82877 82334. Calls to the US number are tracked as call_click.

## 2026-12-23: Daily SEO round 1 (owner request, overrides 7-day rule for the 4 named pages)

| Change | Page |
|---|---|
| Title "Low Ticket Offer Funnel: Steps, Pricing, $847K Example", new description, direct answer, build steps, pricing, low vs high ticket table, 2 FAQs | /blog/low-ticket-offer-funnel |
| Direct answer, table of published law firm campaign results, CTA to Facebook ads for lawyers, 1 FAQ | /blog/law-firm-advertising-examples |
| Title "Truck Accident Leads for Attorneys: 18-Wheeler Cases", new description, pricing section, qualification steps, 2 FAQs | /truck-accident-leads |
| Section on what Facebook ads cost for lawyers (published cost per lead) and how to choose an agency; cost FAQ rewritten; agency FAQ | /facebook-ads-for-lawyers |
| Video schema uploadDate given a timezone (Search Console warning) | /private-mastermind/personal-injury-facebook-ads |

All figures are from published dashboards already on the site. Ops notes in seo-ops/.

## 2026-12-23 evening: SEO run

| Change | Page |
|---|---|
| "PI leads by case type" section, FAQ "What are PI leads?" | /best-personal-injury-lead-generation-companies |
| Title "Workers Comp Leads for Attorneys: Exclusive and Screened", exclusive vs shared section with checklist, 2 FAQs | /workers-comp-leads |

## 2026-12-24 morning: SEO run

| Change | Page |
|---|---|
| Sections on mass tort cases and mass tort PPC, 2 FAQs | /blog/what-is-a-mass-tort |
| Internal link to the mass tort guide | /mass-tort-leads |
| Title "Exclusive MVA Leads for Attorneys", FAQ "Can I buy MVA leads?" | /exclusive-mva-leads |

## 2026-12-24: WhatsApp moved to the US number (owner request)

| Change | Where |
|---|---|
| WhatsApp number +1 (331) 284-3670 with message "Hello Scale With Ads, I found you on scalewithads.us and I would like to know more about getting leads for my law firm." | Floating button, footer, lead forms (src/lib/whatsapp.ts) |
| WhatsApp contact point in Organization schema and agent facts | src/lib/seo.ts, src/lib/agent-facts.json |

## 2026-12-24 evening: SEO run

| Change | Page |
|---|---|
| Sections on legal lead cost and a good cost per signed case, 1 FAQ | /cost-per-signed-case-calculator |
| Title "Facebook Ads for Personal Injury Lawyers: 7-Step Guide", example ad, budget section, 1 FAQ | /blog/facebook-ads-for-personal-injury-lawyers |

## 2026-12-25 morning: SEO run

| Change | Page |
|---|---|
| Google Ads vs Facebook ads paragraph, Google Ads FAQ | /law-firm-marketing/houston-tx |
| Description with "lawyer marketing", Tarrant County FAQ | /law-firm-marketing/fort-worth-tx |
| Title "Personal Injury Law Firm Marketing in Pittsburgh and Western PA", description, Western PA FAQ | /law-firm-marketing/pittsburgh-pa |

## 2026-12-25: Pages that dropped (owner request, 7-day rule waived)

| Change | Page |
|---|---|
| Title starts with the brand name | / |
| Description with query wording, coverage FAQ | /law-firm-marketing/tampa-fl, /law-firm-marketing/orlando-fl, /law-firm-marketing/dallas-tx |
| Title names solicitor advertising, paid social paragraph, FAQ | /law-firm-marketing/uk |
| Title and description "Legal Intake Services", 2 FAQs | /legal-intake |
| Job description section, FAQ, title | /blog/intake-specialist |
| Name examples table, FAQ, title | /blog/law-firm-names |

## 2026-12-25 evening: SEO run

| Change | Page |
|---|---|
| Vetted leads section, FAQ | /mass-tort-leads |
| Description, 2 FAQs (live call leads, buying leads) | /personal-injury-lead-generation |

## 2026-12-26 morning: SEO run

| Change | Page |
|---|---|
| Description, FAQ on what we do and do not offer (intent fix) | /law-firm-marketing/austin-tx |

## 2026-12-26: Indexing fix, internal links

| Change | Page |
|---|---|
| Text link to /blog/find-hidden-facebook-interests | /blog/law-firm-advertising-examples, /blog/can-lawyers-advertise-on-facebook |

## 2026-12-26 evening: SEO run

| Change | Page |
|---|---|
| Buying case leads section, 2 FAQs | /blog/how-to-get-workers-comp-leads |

## 2026-12-27 morning: SEO run

| Change | Page |
|---|---|
| Title, description, contract FAQ | /pay-per-lead-for-attorneys |

## 2026-12-28 morning: SEO run

| Change | Page |
|---|---|
| Description, link to written guide | /private-mastermind/personal-injury-facebook-ads |

## 2026-12-29 morning: SEO run

| Change | Page |
|---|---|
| Title, description, personal branding FAQ | /blog/law-firm-branding |

## 2026-12-30 morning: SEO run

| Change | Page |
|---|---|
| Print ad example, design tips, small firm section, FAQ | /blog/law-firm-advertising-examples |

## 2026-12-30 evening: SEO run

| Change | Page |
|---|---|
| 2 FAQs: Facebook PPC, Facebook marketing vs ads | /facebook-ads-for-lawyers |

## 2026-12-31 morning: SEO run

| Change | Page |
|---|---|
| Internal link to workers comp guide | /blog/law-firm-advertising-examples |
| Internal link to workers comp guide | /blog/how-to-choose-a-legal-lead-generation-company |

## 2026-12-31 evening: SEO run

| Change | Page |
|---|---|
| Title, FAQ on what PI lead gen companies do | /best-personal-injury-lead-generation-companies |

## 2027-01-01 morning: SEO run

| Change | Page |
|---|---|
| Description, 2 FAQs | /mass-tort-leads |

## 2027-01-01 evening: SEO run

| Change | Page |
|---|---|
| FAQ on guaranteed leads | /personal-injury-lead-generation |

## 2027-01-02 morning: SEO run

| Change | Page |
|---|---|
| Description, lead source comparison table | /blog/how-to-get-workers-comp-leads |

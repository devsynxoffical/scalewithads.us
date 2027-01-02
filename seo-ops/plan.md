# SEO plan: scalewithads.us (version 2, from 2 January 2027)

Source of rules: the owner's SEO Recovery Prompt version 2 (2 Jan 2027) plus the standing rules of the SEO chat. Where they differ, the stricter rule applies:
- 7-day rule now covers every SEO edit to a URL, internal link additions included (v2 has no exception).
- No links to or from sister sites without asking the owner first.
- Missing data is marked TO CONFIRM in these files and the daily report, never as placeholder text on live pages.
- Repository is public: competitor notes stay outside the repo; only the gaps are listed here.

Data used for Day 0: Search Console API (3 Oct 2026 to 1 Jan 2027), a crawl of the built site (80 HTML pages), a live status check of all 80 URLs, Lighthouse mobile on 6 pages. Volume and difficulty are TO CONFIRM: the OpenSEO account has 0 credits and Semrush units were not approved. Files: seo-ops/pages.csv, seo-ops/keywords.csv, seo-ops/daily/2027-01-02-day0.md.

## 1. Keep and improve (priority order)
1. /blog/law-firm-advertising-examples: 1,081 impressions, position 22.3 (90 days). Main keyword "law firm advertising examples". Expand by channel (Facebook, Google search, LSA, TV, radio, billboard, print, retargeting, YouTube), what works in each, links to /law-firm-advertising and /facebook-ads-for-lawyers. Real third party ad examples: owner to confirm whether naming real law firms' public ads is acceptable (TO CONFIRM); otherwise templates only. Next eligible: 7 Jan (last edit 31 Dec).
2. /mass-tort-leads: 877 impressions, 40.9. Add tort types the firm screens for, a state bar compliance block, the intake process. Cost per signed case ranges: TO CONFIRM (no published mass tort results). Next eligible: 8 Jan.
3. /personal-injury-marketing: target for "personal injury marketing" and "personal injury law firm marketing" (Houston page ranks better for both today). Strengthen it, then link from /law-firm-marketing/houston-tx with that anchor. Houston eligible now; /personal-injury-marketing eligible now.
4. /facebook-ads-for-lawyers: 2,166 impressions at 76.3. Content already complete; needs authority and internal links. Next eligible: 6 Jan.
5. /personal-injury-lead-generation: 947 impressions at 57.2. Next eligible: 8 Jan.
6. /google-ads-for-lawyers: 476 impressions at 55.2. Eligible now.
7. /best-personal-injury-lead-generation-companies: 295 at 31.3. Next eligible: 7 Jan.
8. /law-firm-advertising: 230 at 54.3. See decision D1.
9. /legal-lead-generation: 228 at 47.9. Only 9 contextual links in. Eligible now.
10. /blog/how-to-get-workers-comp-leads: 166 at 17.1, several queries at 6 to 10. Next eligible: 9 Jan.

## 2. Cannibalisation (winner first)
- "law firm advertising": /blog/law-firm-advertising-examples (25.1, 234 impr) vs /law-firm-advertising (53.9, 100). Decision D1 below.
- "personal injury marketing" and "personal injury law firm marketing": /personal-injury-marketing (target) vs /law-firm-marketing/houston-tx (ranks 19 to 31). Fix: link Houston to the national page; keep Houston on "law firm marketing Houston".
- "personal injury lead generation": /personal-injury-lead-generation (target) vs /best-personal-injury-lead-generation-companies (25.6). Keep the comparison page on "best ... companies".
- "workers comp leads": /workers-comp-leads (target) vs the workers comp guide. Guide keeps "how to get workers comp leads".
- "mva leads", "mva leads for attorneys": shown with /personal-injury-lead-generation at 77 to 80; target /exclusive-mva-leads.
- "plaintiff law firms mass tort facebook advertising", "facebook advertising for mass torts": /mass-tort-leads (target, 14.9 and 32.9) vs /facebook-ads-for-lawyers (54 to 57).
- "legal lead generation", "law firm lead generation": /legal-lead-generation (target) vs /blog/how-to-choose-a-legal-lead-generation-company.

## 3. Merge
- None proposed. The three cost posts and the lead pages share 47 to 54% of text (shared sections and FAQs); fix by rewriting shared blocks, not merging.

## 4. Noindex (needs owner approval)
Location pages with over 60% text shared with sibling city pages and little or no search demand:
- /law-firm-marketing/dallas-tx (73% shared, 583 unique words, 21 impr at 90.4)
- /law-firm-marketing/san-antonio-tx (69%, 26 impr at 55.4)
- /law-firm-marketing/jacksonville-fl (67%, 6 impr)
- /law-firm-marketing/orlando-fl (64%, 6 impr)
- /law-firm-marketing/fort-lauderdale-fl (63%, 14 impr)
- /law-firm-marketing/uk/manchester (62%, 2 impr)
Alternative to noindex: rewrite each with unique local content (courts, local competition, local data) at 1 page per day. Houston (70%), Fort Worth (70%), Austin (70%), Texas (71%), London (63%) rank or get impressions: rewrite these, do not noindex.
- /lead-pilot: 493 words, 1 link in, not a law firm page. Owner to say what it is for.

## 5. Return 410
- None. Old URLs that still get impressions all 301 correctly (see section 7).

## 6. Redirect
- None new.

## 7. Technical fixes
Can start now (no deletes or moves):
- T1 Homepage title is 65 characters; shorten to 60 or less. Titles also over 60: /law-firm-marketing/uk (68), /law-firm-marketing/pittsburgh-pa (63), /best-personal-injury-lead-generation-companies (62, eligible 7 Jan).
- T2 Homepage body links only to /contact; all service links are in the header and footer. Add contextual links from homepage copy to the 6 main money pages.
- T3 Money pages with under 5 contextual links in: /services (4), /facebook-ads-vs-google-ads-for-lawyers (4), /slip-and-fall-leads (5), /pay-per-lead-for-attorneys (9), /best-personal-injury-lead-generation-companies (8), /legal-lead-generation (9), /motorcycle-accident-leads (10). Add links from related guides.
- T4 llms.txt: last updated 2 Dec, and the "Who it is for" line leads with coaches and B2B founders. Lead with law firms, refresh the date, keep the URL list.
- T5 Images without width and height: homepage 64 (client logos), /about 38, /private-mastermind/personal-injury-facebook-ads 15, /private-mastermind 6, /paid-pilot 6, /contact 6. CLS is already 0, so low priority.
- T6 Unused JavaScript about 120 KB per page (Lighthouse). Framework code; no copy-level fix. Report only.
Needs owner approval (hosting): 
- T7 http://scalewithads.us/ takes 2 redirects (http to https, then to www). One hop is better. Hosting setting.
Checked and fine: robots.txt (AI crawlers allowed, sitemap listed); sitemap (78 URLs, all 200, all indexable, matches the built pages, real lastmod dates); canonicals (self-referencing on all indexable pages); one H1 per page; all JSON-LD valid; pages are static HTML, so nav and footer links are in the server HTML; phone +1 (331) 284-3670 and hello@scalewithads.us are the same on every page.
Old URLs with impressions, all 301: /case-studies/* and /facebook-ads-for-roofing-companies go to roofingsystems.co (sister site, same family, existing redirects); /metads, /features, /paidpilot, /medialibrary, /privatemastermind go to their pages on this site.

## 8. Missing pages to create (owner approves topics first)
- "mass tort advertising" (96 impressions at 60.6 with /mass-tort-leads, which targets "mass tort leads"). Volume and difficulty TO CONFIRM.
- No other buyer query without a page. "dui attorney facebook ads" (121 impressions) is not a service the agency offers: skip.

## 9. Competitor gaps (search results for the 10 buyer keywords, 2 Jan; Google ranks not available)
- Facebook ads for lawyers: state bar filing rules (Florida review, Texas filing), practice area fit, cost benchmarks, Facebook vs Google intent.
- PI lead generation and pay per lead: cost per lead ranges, exclusive vs shared, speed to lead, PPL vs PPC vs retainer comparison, return policy.
- Mass tort leads: named active torts, lead fraud checks, per lead vs per retainer pricing, lead to retainer rates.
- PI marketing: numbered ideas format, local SEO and map pack, video, ROI tracking.
- Exclusive MVA and truck accident leads: results look winnable; lead formats (form, live transfer, signed retainer), verification, sub case types, timing after the crash.
- Any benchmark figure from other sites may only be used with the source named.

## 10. Decisions for the owner
- D1 Which page owns "law firm advertising": the examples post (ranks 25) or the /law-firm-advertising service page (ranks 54)? Recommendation: the service page owns it; the post links to it with that anchor and keeps "law firm advertising examples".
- D2 Approve the noindex list in section 4, or choose rewrites.
- D3 Approve the new page topic in section 8.
- D4 Google Business Profile name, address and phone, to match NAP and schema.
- D5 Search Console Page indexing exports into seo-ops/data/ (not available through the API).
- D6 Switch the twice daily scheduled run to the version 2 daily loop?

---

## History (version 1 plan, kept for reference)

Daily run at 10:10 Asia/Karachi (from 24 Dec). Step 1 each day: write seo-ops/daily/YYYY-MM-DD-prompt.md. Live check: node seo-ops/livecheck.js /path ... (screenshots to SHOT_DIR). Rules: docs/seo-changelog.md and the standing rules of the SEO chat. No page edited twice in 7 days, except bug fixes and internal links.

## Approved cleanup actions
- Keep the sitemap to 200 pages that are indexable. Checked 23 Dec: 78 URLs, all 200, none redirect.
- Add internal links to any sitemap page Google has not indexed.

## Index status (URL Inspection, 23 Dec 2026)
- 77 of 78 sitemap URLs: Submitted and indexed.
- 1 URL unknown to Google: /blog/find-hidden-facebook-interests (8 internal links already point to it). Submitted with IndexNow. Owner: request indexing in Search Console URL Inspection.
- The 9 "Page with redirect" and 18 "Crawled, currently not indexed" URLs in Search Console are not in the sitemap. They are old or non-canonical URLs (old roofing pages and short links that 301, .html and http variants). Owner: export both lists from Search Console (Indexing, Pages, open the reason, Export) so each URL can be checked here.

## Thin or off-topic pages (review only, ask before any noindex, redirect or deletion)
- /media-library, /paid-pilot, /lead-pilot, /v2: not law firm pages. Keep out of new internal links.
- /blog/find-hidden-facebook-interests, /blog/vsl-script-structure, /blog/low-ticket-offer-funnel: not legal topics, kept because they rank or support case studies.

## Page queue (positions 4 to 30, most impressions first)
- Done 23 Dec: /blog/low-ticket-offer-funnel, /blog/law-firm-advertising-examples, /truck-accident-leads, /facebook-ads-for-lawyers.
- Next eligible after 30 Dec for these four.
- Candidates: /law-firm-marketing/houston-tx (pos 31), /law-firm-marketing/pittsburgh-pa (25), /law-firm-marketing/canada/vancouver (16), /workers-comp-leads (workers comp lead queries 10 to 15).

## Recheck
- 15 Jan 2027: positions for the pages changed 17 to 23 Dec.

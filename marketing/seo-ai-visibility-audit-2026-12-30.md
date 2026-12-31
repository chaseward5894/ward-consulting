# SEO, local search and AI-search visibility audit (2026-12-30)

Scope: wardconsultingco.com, the GitHub repo, crawler access through Vercel, Google Search Console, Bing Webmaster Tools, the Google Business Profile, Yelp, Bing Places, other listings, and the Murfreesboro competitors.

Labels: **Confirmed** means checked directly today, in the live site, an account dashboard or a search result. **Needs access** means it needs Chase to sign in or decide. Search results were checked in a Chrome profile signed into the Ward Google account (with `pws=0`), so treat positions as approximate. The 30-day test at the end uses a private window.

## Bottom line

The site itself is not the problem. Google, Bing and OpenAI's search crawler can reach it, both key pages are indexed in Google and Bing, and the Murfreesboro page already ranks on page 1 of Google for all three target searches. What holds back AI answers is the information *around* the site:

1. **Some search indexes still hold the old homepage.** Brave Search (used by several AI assistants) still shows the early-December homepage: "Lead Response & Google Review Automation for Local Service Businesses", based in Nashville, with the $300 / $400 / $600 packages. This is the "outdated homepage with old prices and conflicting city" that assistants repeat. Confirmed in Brave and in a separate web-search tool. Bing's copy is newer but dates from Dec 24–26, before the Dec 28 metadata update.
2. **Weaker local signals than the map-pack competitors.** Google ranks local results on relevance, distance and prominence (see "How local ranking works" below). There is no single proven cause, but compared with the three map-pack businesses we have no reviews (they have 1–12), no storefront address near the searcher (we're a service-area business), only a general "Consultant" category, and fewer mentions on other sites. The Bing Places listing isn't live on Bing Maps yet, and Yelp still lists "IT Services & Computer Repair".
3. **AI answers lean on listings and roundup articles.** Industry studies find Yelp in most ChatGPT local answers, and OpenAI doesn't publish its local data sources. A "5 AI service providers in Murfreesboro" roundup (peekwire.com) and the Rutherford County Chamber's "AI & Technology Consulting" directory both exclude us.

No change can guarantee a mention by ChatGPT or any other assistant. The plan below fixes what is in our control and measures the rest.

## Confirmed findings

### Crawling and access (all pass)
- Spoofed-agent test: robots.txt, sitemap.xml, llms.txt, the homepage and /ai-consulting-murfreesboro-tn return 200 with full HTML for Googlebot (desktop and smartphone), Bingbot, OAI-SearchBot, ChatGPT-User, GPTBot, PerplexityBot, ClaudeBot and Applebot. No agent is blocked by user agent.
- **Real verified crawlers reached the site through Vercel in the past day** (Vercel Firewall > Bot Management): bingbot 13, googlebot 11, perplexitybot 3, oai-searchbot 2, gptbot 1, claude-user 4. Bot Protection is **Off**, AI Bots is **Allow**, Attack Mode is off, there are no IP blocks and no custom bot rules. The only rule is the contact-form rate limit, which applies to /api/contact only.
- robots.txt allows everything except /api/ and points to the sitemap.
- http and www redirect to https://wardconsultingco.com with a 308. ward-consulting.vercel.app redirects to the live domain with a 307. Preview deployments sit behind Vercel login and send `X-Robots-Tag: noindex`, so they can't create duplicate content.
- Every page has a self-referencing canonical on the live domain and no noindex. All 22 sitemap URLs return 200. JSON-LD validates: ProfessionalService (city-level Murfreesboro 37130 address, areaServed, phone, sameAs = Facebook, Google Business Profile, Yelp), WebSite, FAQPage, Service, BreadcrumbList and Article.
- The homepage links to the Murfreesboro, Nashville and training pages in the footer. The Murfreesboro page is also linked from /ai-opportunity-finder and listed in the sitemap.

### Google (Search Console, Ward account)
- **Homepage:** "URL is on Google". Last crawled **Dec 23** (Googlebot smartphone). User-declared canonical https://wardconsultingco.com/. Search Console reports "No referring sitemaps detected", because the sitemap listed the root without a trailing slash (fixed below).
- **/ai-consulting-murfreesboro-tn:** "URL is on Google", last crawled Dec 28, found through the sitemap and /ai-opportunity-finder, valid breadcrumbs.
- **Pages report:** 19 indexed, 5 not indexed.
  - 2 are "Alternate page with proper canonical tag" (the `?service=` and UTM variants; this is fine).
  - 3 are "Discovered – currently not indexed": /ai-for-home-service-businesses, /guides/ai-phone-receptionist and /privacy.
- **Sitemap:** submitted Dec 23, last read Dec 30, Success, 22 URLs.
- **Performance, last 3 months:** 4 clicks, 385 impressions, average position 46.7.
  - The Murfreesboro page had 75 impressions at average position 54. The homepage had 26 impressions at position 8.8.
  - No query containing "murfreesboro" has enough volume to show yet, apart from "ai receptionist murfreesboro" (5 impressions, position 26).
- **Signed-in Google results (approximate):**
  - "AI consultant Murfreesboro TN": the Murfreesboro page is organic #3, behind murfreesborotennesseeaiconsultant.com (PRESWERX) and rayarceneaux.org. The map pack shows Enterprise Intelligence Group (5.0, 8 reviews), You Try AI (5.0, 12) and Revio (5.0, 1). We aren't in it.
  - "small business AI consulting Murfreesboro": the Murfreesboro page is #1 and the homepage #5.
  - "ChatGPT implementation consultant near Murfreesboro": the Murfreesboro page is #1 and the homepage #7.
  - Google already shows the current homepage title and snippet.

### Google Business Profile (verified, managed by the Ward account)
- Accurate and consistent with the site:
  - Name, primary category Consultant plus Business management consultant, (615) 663-9319.
  - Website with GBP UTM, Facebook link.
  - Service-area business with no address, 12 service areas (Murfreesboro, Smyrna, La Vergne, Nashville, Franklin, Brentwood, Mt. Juliet, Lebanon, plus Rutherford, Davidson, Williamson and Wilson counties).
  - Hours 9 AM–10 PM daily. Current AI-first description.
- Gaps:
  - **0 reviews.** This is one prominence signal among several; see "How local ranking works".
  - Google marks the profile strength as incomplete; "Opening date" is empty.
  - 78 people saw the profile in search last month. 7 customer interactions all year.

### Bing (Webmaster Tools, Ward account)
- **Homepage:** indexed, first discovered **Jun 1, 2021** (the domain had an earlier history), last crawled **Dec 24**.
  - The live test passes: Bingbot fetched the current page, so it can be indexed.
  - One live error: "Title too long" (it was 78 characters). Fixed below.
  - One notice: "Alt attribute missing" on 4 video thumbnails. These sit inside labeled play buttons, so empty alt text is correct for accessibility; no change.
- **/ai-consulting-murfreesboro-tn:** indexed, last crawled Dec 26, "Title too long" (it was 71 characters). Fixed below.
- **Bing search "AI consultant Murfreesboro TN":** the Murfreesboro page is #4, behind murfreesborotennesseeaiconsultant.com, rayarceneaux.org and an Indeed jobs page. Bing still shows the pre-Dec-28 descriptions.
- **AI Performance (beta, Copilot citations):** 2 citations on Dec 28. Use this as the AI baseline.
- **Bing Places:** imported from GBP on Dec 24, "Pending publish (7–12 days)". On Dec 30 it **doesn't show on Bing Maps yet**. Checking the dashboard needs Chase's sign-in (Google popup).

### Other indexes and listings
| Where | What it shows | Status |
|---|---|---|
| **Brave Search** | Old homepage: "Lead Response & Google Review Automation for Local Service Businesses" | **Outdated.** Brave has no submission console we can use; it updates on recrawl. |
| Other web-search tools used by assistants | Old homepage: Nashville, "automate lead follow-up and Google review requests", $300 / $400 / $600 packages, wardconsulting99@gmail.com | **Outdated** copy of our own old homepage |
| Yelp (claimed) | Current description, phone, website, Murfreesboro service area, 9–10 daily, no prices | Mostly right. **Still lists "IT Services & Computer Repair"**, which we removed on Dec 28; the removal didn't stick. 0 reviews. |
| MapQuest | "Ward Consulting, 8 N Public Sq, Murfreesboro", which describes a local attorney, Charles G. Ward | Not our listing. Name collision only; could confuse assistants. |
| Facebook Page | Current AI-first bio | OK |
| Other "Ward Consulting" businesses | Stamford CT (supply chain, 2002), Voorhees NJ, wardconsultingcompany.com (bookkeeping), Austin TX, wardconsulting.ai | Name collisions. Addressed with sameAs and the llms.txt note. |

I found no live directory with our old prices. The old prices and the Nashville location come from **stale search-engine copies of our own early homepage**, mainly Brave's.

### Competitors that appear for Murfreesboro AI searches
| Competitor | Where it shows | What it has that we don't |
|---|---|---|
| PRESWERX (murfreesborotennesseeaiconsultant.com) | Google #1 and Bing #1 | Exact-match domain, a site built only for Murfreesboro |
| Ray Arceneaux, MBA (rayarceneaux.org) | Google top 3, Bing #2 | Named local consultant, long-running content |
| Enterprise Intelligence Group | Google map pack | Street address on N Thompson Ln, 8 reviews, open 24 hours |
| You Try AI | Google map pack | 12 reviews, 3+ years in business |
| Revio – AI for Business | Google map pack | 1 review, Consultant category |
| Cedar Grove Consulting (cedargroveai.com, boroaiworkshop.com) | Google page 1 | Murfreesboro-based, public workshops (from $3,500), a second workshop site |
| Gladiator IT, Hex AI Systems, AutomateNexus, NeoTek, Agent Architects | Google, Bing and the roundup articles | City landing pages, appearances in "top AI providers" lists |

Most of what these competitors have that we lack is reviews and mentions on other sites, not better pages. Our Murfreesboro page already outranks most of them on Google.

## How local ranking works (what we can and can't influence)
Google says local results are based mainly on **relevance**, **distance** and **prominence** (Google Business Profile Help, "Tips to improve your local ranking on Google"). No one outside Google knows the exact weighting, and reviews alone don't decide a ranking.
- **Relevance:** how well the profile and website match the search. That covers the primary and secondary categories ("Consultant", "Business management consultant"; Google has no "AI consultant" category), the description, services and website content. Ours is strong on the website and fair on the profile.
- **Distance (proximity):** how far the business is from the searcher or the searched place. Service-area businesses don't show an address. Google doesn't publish how it measures their distance; the common view among practitioners is that it uses the hidden verified address. Competitors with a public address in central Murfreesboro (e.g. Enterprise Intelligence Group on N Thompson Ln) have an advantage we can't copy without publishing an address. You decided not to publish one.
- **Prominence:** how well known the business is. That covers reviews (count and rating), mentions and links from other sites, articles and directories, and Google's view of the website's standing. Competitors lead here mainly on reviews and roundup or Chamber mentions.
- **What we can do honestly:** keep categories, services and the description accurate; earn genuine reviews from real clients; earn real local mentions. Distance is mostly fixed.

## Fixes completed in the repo (approved; deployed Dec 30 in commit 087cf8f)
1. **Shorter titles** on the pages that matter for local search; Bing flagged two as errors.
   - Home: "Small Business AI Consulting in Murfreesboro, TN | Ward Consulting" (was 78 characters)
   - Murfreesboro: "AI Consulting in Murfreesboro, TN | Ward Consulting" (was 71)
   - Nashville: "AI Consulting for Nashville Small Businesses | Ward Consulting" (was 81)
   - Training: "ChatGPT & Claude Setup and Team Training | Ward Consulting" (was 78)
2. **Our Work meta description** cut from 230 to 147 characters. The Dec 30 update had made it too long.
3. **Sitemap:**
   - The homepage is now listed as `https://wardconsultingco.com/` with a trailing slash, to match what Search Console inspects.
   - Real `lastmod` dates: 2026-12-30 for home, AI Tools, Our Work and the 3 local pages, which changed since Dec 28.
4. **llms.txt** (informational only; there's no evidence any assistant ranks sites by it): new "Business profiles" section (Google Business Profile, Yelp and Facebook links). Also a two-line note: we're based in Murfreesboro, we aren't affiliated with other businesses named Ward Consulting, we don't publish prices, and the starter packages on an earlier version of the site are no longer offered.
5. The profile links now live in one place (`PROFILE_LINKS` in lib/schema.ts). The Organization `sameAs` and llms.txt both read from it.

Checks: `tsc` clean, `npm test` 10/10, production build passes (35 pages). A local production server confirmed the new titles, canonicals, sitemap dates, llms.txt and sameAs.

**Deliberately not changed:** the homepage design and copy, no new SEO pages, no keyword additions. Titles over 65 characters on guides and industry pages are low priority and were left alone.

## Deploy and submission log (Dec 30, after approval)
- **Deployed:** commit 087cf8f, plus this report in 68b366c. Pushed to master and live on Vercel within about 60 seconds. A fresh build passed first (35/35 pages, tests 10/10). Before pushing I checked that the remote had no newer commits.
- **Checked live:**
  - Titles: home 66 characters, Murfreesboro 51, Nashville 62, training 58, Our Work 49.
  - Sitemap: the root URL now ends in a slash, with lastmod 2026-12-30.
  - llms.txt: has the "Business profiles" section.
  - JSON-LD sameAs: lists the GBP, Yelp and Facebook profiles.
  - Googlebot: gets 200.
- **IndexNow:** returned 200 OK for 8 URLs: /, /ai-consulting-murfreesboro-tn, /ai-consulting-nashville-tn, /chatgpt-claude-training, /our-work, /ai-tools, /sitemap.xml and /llms.txt. This reaches Bing, Yandex and other IndexNow engines. Google doesn't use IndexNow.
- **Google Search Console:** "Indexing requested" (added to the priority crawl queue) was confirmed for 6 pages: /, /ai-consulting-murfreesboro-tn, /ai-consulting-nashville-tn, /chatgpt-claude-training, /our-work and /ai-for-home-service-businesses (that last one was "Discovered – currently not indexed").
  - /guides/ai-phone-receptionist now inspects as "URL is on Google", so no request was needed.
  - sitemap.xml was resubmitted: Success, 22 pages, read Dec 30.
  - A request only queues a crawl. It doesn't guarantee indexing or a ranking change.
- **Bing Webmaster Tools:** "6 URLs submitted successfully" for /, the Murfreesboro, Nashville, training, Our Work and AI Tools pages (daily quota 100). sitemap.xml was resubmitted: "successfully submitted for processing".
- **Yelp:** nothing was changed. "IT Services & Computer Repair" is still listed. In the category editor, the consulting-related options are Business Consulting (already our first category), Software Development, Marketing and Art Consultants. Yelp has no AI, technology or training category for this kind of work. **Update (Chase approved):** replaced with Professional Services > Software Development. The Yelp for Business dashboard said "Success" and kept the change after a reload. Right after saving, the public page still showed IT Services & Computer Repair, probably because of Yelp's review or caching delay. Recheck the public page on Jan 4.
- **Bing Places:** we aren't signed in. Searching "Ward Consulting Murfreesboro TN" on Bing Maps shows only the city, so the listing isn't public yet. Its publication status can only be seen after the owner signs in.
- **GBP hours:** the profile says 9:00 AM–10:00 PM every day. The public booking page offers Mon–Fri 5:00–8:00 PM (last slot 7:30), Sat 10:30 AM–2:00 PM, and nothing on Sunday. So the profile overstates availability. Yelp shows the same 9–10 daily hours. **Chase's decision:** keep 9 AM–10 PM daily. Chase can answer calls during the workday most of the time. The booking page is a narrower window for scheduled consultations only.

## Prioritized action plan

### Now (after the deploy is approved)
1. **Deploy** the repo fixes, then run IndexNow for the changed URLs (Bing, Yandex and others).
2. **Google Search Console:**
   - Request indexing for `/`, last crawled Dec 23 with old metadata; this is the most important one.
   - Then /ai-consulting-murfreesboro-tn, /our-work, /ai-consulting-nashville-tn and /chatgpt-claude-training.
   - Request again for /ai-for-home-service-businesses and /guides/ai-phone-receptionist.
   - Resubmit sitemap.xml.
3. **Bing Webmaster Tools:** Request indexing for `/` and /ai-consulting-murfreesboro-tn, which are on stale Dec 24/26 copies, and resubmit the sitemap.
4. **Yelp:** remove "IT Services & Computer Repair" again (public change, needs approval), and check a week later that it stuck.

### This week (owner)
5. **Bing Places:** sign in at bing.com/forbusiness (Ward Google account, "Continue with Google") and check that the listing moved from "Pending publish" to "Published". If it's still pending after Jan 5, use the dashboard's support link.
6. **Reviews (prominence):** reviews are one prominence signal, not a proven sole cause. Ask **only people who have actually received or experienced Ward's services**, such as paying clients, or someone who received a real consultation or deliverable, for a review on the Google review link (https://g.page/r/CTnetSsbxuriECE/review). Never ask friends or acquaintances who haven't used the service. Never write, buy, swap or incentivize reviews. Yelp forbids asking for Yelp reviews, so never ask there. Until the first clients, there's nothing to request.
7. **GBP:** add an Opening date if you're comfortable with it. Keep posting weekly; the posts are already scheduled.

### Next 30 days (local authority, $0 options; each needs approval)
8. **Foursquare** (free business listing) and **Apple Business Connect**. Studies list both among the local sources ChatGPT and Apple use. You chose to skip Apple on Dec 24 because of its address requirement, so reconsider only if it allows a service-area listing.
9. **Roundup inclusion:** ask the author of the peekwire.com "AI service providers in Murfreesboro" article to consider Ward Consulting. This is a single, honest outreach email that I'd draft for you to approve.
10. **Rutherford County Chamber of Commerce** has an "AI & Technology Consulting" directory category that ranks on page 1. Membership costs money, so it's your call under the no-spend rule.
11. Local, earned mentions are worth more than anything else here: a free workshop with a library or the MTSU small business center, or a real case study once the first client allows it.

### Not recommended
New city or keyword pages, review gating or incentives, paid "AI visibility" services, link schemes, or changes to live ads.

## Owner actions that need Chase
| Action | Why I can't do it |
|---|---|
| Approve the deploy of the repo fixes | Pushing master changes the live site |
| Approve the Yelp category removal | Public listing change |
| Bing Places status check | Google sign-in popup has to be completed by you |
| Ask actual clients (people who received Ward's services) for Google reviews | Must come from you, to real customers only |
| Decide on Foursquare, Chamber (paid) and roundup outreach | New accounts, a cost, or outreach |
| Optional: Search Console Domain property | Needs a Namecheap DNS TXT record; Namecheap needs your sign-in |

## 30-day measurement (start Mon Jan 4, repeat every Monday)
**1. Search Console** (Performance > Search results, last 7 days, compared with the previous period). Record:
- Total impressions and clicks.
- Impressions and position for the pages / and /ai-consulting-murfreesboro-tn.
- Queries containing "murfreesboro", "rutherford" or "smyrna". Use the Query filter "contains".
- Page indexing count: 19 indexed and 5 not indexed today.

**2. Bing Webmaster Tools:**
- Search Performance impressions.
- **AI Performance** citations (baseline: 2).
- Last crawl date for / and the Murfreesboro page.

**3. GBP Performance:** searches and views for the month, and calls and website clicks.

**4. Repeatable search test**, in a private or incognito window, with location set to Murfreesboro:
- Queries:
  - "AI consultant Murfreesboro TN"
  - "small business AI consulting Murfreesboro"
  - "ChatGPT implementation consultant near Murfreesboro"
- Run each query in Google (organic position, plus map pack yes/no), Bing (organic position), ChatGPT with search on ("Who are AI consulting businesses in Murfreesboro TN?"), Perplexity, Microsoft Copilot, and Brave Search (is the old homepage title still showing?).
- Record mentioned yes or no, position, and whether the details are correct (city, services, no old prices). Use the same wording every week and log it in a simple table.

**Baseline (Dec 30):**

| Query | Google (signed in) | Bing | Map pack |
|---|---|---|---|
| AI consultant Murfreesboro TN | #3 | #4 | no |
| small business AI consulting Murfreesboro | #1 | (unclear results) | no |
| ChatGPT implementation consultant near Murfreesboro | #1 | (unclear results) | no |

Brave shows the old homepage. Copilot citations: 2.

**Day-30 success looks like:**
- Brave and Bing show the current homepage title and description, and the old prices no longer appear in assistant answers.
- Bing Places is live.
- Any first clients have been offered the review link.
- Search Console shows Murfreesboro queries with impressions.
- At least one AI assistant names Ward Consulting with correct details in the weekly test.

None of these are guaranteed. They're what to watch.

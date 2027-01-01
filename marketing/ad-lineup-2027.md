# Ad lineup: finished videos ready to run as Meta ads (drafted 2027-01-01)

**Status: LINEUP ONLY. Nothing is built in Ads Manager, and no budget is approved.** On 2027-01-01 the owner said the
agent-morning video, the QuickBooks one and several other recent videos could all be good ads. Money is "down the road":
before any of these run, the owner approves the budget and dates, and raises the ad account's spending limit themselves
($150 today, about $43 left; the old ad uses that Jan 4-8).

**Owner decision 2027-01-01:** "set those ads up once we get closer to those dates and run two at once with a $450 total
limit." Plan: tests 1 and 2 run **side by side Jan 11-21** ($10/day each, $200), then test 3 **Feb 1-11** ($100). With
the old ad's ~$150 lifetime spend that totals about $450, the new account limit (Chase raises it in Meta billing).
Scheduled tasks build them **paused** for Chase's final go: `build-ad-flights-1-2` (Sun Jan 10) and `build-ad-flight-3`
(Fri Jan 29). Each checks the limit was raised first and builds nothing if it wasn't.

**2027-01-01: Chase raised the account spending limit to $450.** Nothing new is built or running; the old ad still runs only Jan 4-8.

What's already set: the old "AI Integrations Video - v1" ad runs Jan 4-8, and a read-only results check runs Jan 9.
Those results should decide which flight goes first.

## The videos (all Mia voice, captions burned in, fictional businesses and sample data, labeled on screen)

| # | Video | Length | Sizes | Problem it opens with | Organic status | Lands on |
|---|---|---|---|---|---|---|
| A | Agent morning: "What if Monday's admin was done before you sat down?" | 38 s | 9:16, 4:5, 1:1 | Admin piling up before the day starts | Still post planned for Wed Feb 3 (approved) | Homepage |
| B | Tuesday-night quote | 35 s | 9:16, 1:1 | Typing up quotes at 9 PM | Never posted | Opportunity Finder |
| C | QuickBooks sync reel | 34 s | 9:16 | Typing finished jobs into QuickBooks by hand | **Held back for ads** (never posted) | Homepage |
| D | Website requests reel (Make) | 37 s | 9:16 | Sorting website requests by hand | **Held back for ads** (never posted) | Homepage |
| E | Estimate follow-up reel | 27 s | 9:16 | Estimates that never hear back | Organic Reel Jan 7 | Homepage |
| F | Technician reports reel | 25 s | 9:16 | Rough truck notes becoming office paperwork | Organic Reel Jan 28 | Homepage |

Files:
- A: `C:\Dev\WardConsultingVideos\output\agent-morning-mia-2026-12-31\07-agent-morning-mia-2026-12-31-{9x16,4x5,1x1}.mp4`
- B: `C:\Dev\WardConsultingVideos\output\06-tuesday-night-quote-mia-2026-12-28-{9x16,1x1}.mp4`
- C, D: `C:\Dev\WardConsultingVideos\output\demo-videos-2026-12-30-sync\ward-{quickbooks-sync,website-requests}-reel.mp4`
- E, F: `C:\Dev\WardConsultingVideos\output\demo-videos-2026-12-30-v2\ward-{estimate-followup,technician-reports}-reel.mp4`
  (v2 is the approved version on the site and in the scheduled Reels)

Left out: the brand video (49 s, too general for a cold audience), "Where to start" (older voice), and the AI-integrations
video (already the current ad, with 0 leads so far).

## Suggested flights (each is a separate $100 test, so results stay comparable)

One campaign per flight, one ad set (same targeting as today), two ads so Meta can pick the stronger one. **$10/day for 10
days = $100 per flight.** Success rule: at least 1 qualified lead (form, booking, call, or a Finder visitor who leaves
contact details) per $100. If a flight brings none, stop it and put the money back into calling.

1. **Flight 1: everyday admin (A + B).** The broadest problems, and A matches the new homepage line. Suggested start:
   about Jan 11, after the Jan 9 results check.
2. **Flight 2: connected workflows (C + D).** More specific and trade-heavy. Shows real tools working together, the
   clearest proof that we do more than "use ChatGPT".
3. **Flight 3: follow-up and field paperwork (E + F).** Run after their organic Reels (Jan 7 and Jan 28), so Page
   followers see them first.

All three flights add up to **$300**. The spending limit would need raising to about **$450** (the owner's change in Meta
billing). If money is tighter, run only Flight 1 and let its result pick the next one.

## Ad copy (drafts; primary text, then headline)

Every ad: headline **"Make AI work for your business"** unless noted, description **"Free 15-minute call · Murfreesboro
& Nashville"**, CTA button **Learn more**, URL parameters as in `landing-page-urls.md`.

- **A.** What if Monday's admin was already done when you sat down? New inquiries sorted with replies drafted. Quiet
  estimates lined up for a follow-up. Calendar conflicts flagged. We set up AI tools and agents that handle routine work
  and flag what needs your attention, in your own accounts and tested before they go live. Free 15-minute call.
- **B.** It's 9 PM and you're still typing up today's quotes? With AI set up for your business, rough job notes become a
  clean quote and a follow-up email. You check it and send it. What else could AI take off your plate? Take the free
  2-minute AI Opportunity Finder. *(Headline: "What could AI take off your plate?" · CTA: Learn more · URL:
  /ai-opportunity-finder)*
- **C.** Still typing finished jobs into QuickBooks by hand? Jobs that check out turn into invoices on their own.
  Anything unclear waits for your bookkeeper, and nothing goes out unchecked. (Demo: made-up business, sample data.)
- **D.** Stop sorting website requests by hand. Every request is labeled the moment it comes in: quotes to the owner,
  service calls to the office, and spam out of the way. (Demo: made-up business, sample data.)
- **E.** Sent an estimate and never heard back? Each morning starts with a list of who's due for a follow-up, with a
  friendly first draft ready. You read it, change anything, and send it. (Demo: made-up business, sample data.)
- **F.** Rough notes from the truck, turned into a clean office summary, a customer-friendly note and a completion form
  ready to sign. The office checks everything before it goes out. (Demo: made-up business, sample data.)

## Settings (same for every flight)

- Objective Leads, website, Pixel `Lead`. Targeting: Murfreesboro +35 mi, age 25+. **Facebook placements only** (no
  Instagram account).
- Advantage+ creative enhancements, video touch-ups, flex media, "enhance CTA", music and auto-translations all **off**
  ("Review defaults" should read 5). Decline every budget-increase and "boost" suggestion.
- Use each video's own captions (burned in). Turn off Meta's auto-generated captions so they don't double up.
- Names: `agent-morning-jan`, `workflows-feb`, `field-paperwork-feb` (these become the UTM values).

## Policy and accuracy check

- Every video labels itself ("Illustrative example" or "Demo: made-up business, sample data") and uses fictional names. ✔
- No results, savings, client names, pricing or "new for us" wording; no platform shown as a partner. ✔
- Customer-facing steps always show the owner approving (check, OK, send). ✔
- No personal-attribute wording; not a special ad category. ✔

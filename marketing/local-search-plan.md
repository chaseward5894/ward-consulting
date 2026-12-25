# Local search plan: free listings and Google Business Profile posts

Drafted 2026-12-22. Website pages approved and published 2026-12-22. The 4 Google Business Profile posts below were approved 2026-12-22 (one a week). Listings still need Chase to sign in for each one. Everything here is free. Skip anything that turns out to cost money.

## The one rule: same details everywhere

Google, Bing, Apple and the AI assistants trust a business more when every listing matches exactly. Use these, word for word, everywhere:

| Field | Use exactly |
|---|---|
| Name | Ward Consulting |
| Phone | (615) 663-9319 |
| Website | https://wardconsultingco.com |
| Email | hello@wardconsultingco.com |
| Short description | Ward Consulting helps small businesses in Murfreesboro, Nashville and Middle Tennessee put AI to work: ChatGPT and Claude setup and team training, workflow automation, AI phone receptionists, and websites. Plain English, set up in your own accounts, with a free 15-minute consultation. |
| Location | Service-area business: Murfreesboro, Smyrna, Nashville and Middle Tennessee. **Never show a street address.** |
| Hours | Same as Google Business Profile |

## Free listings checklist

Each one needs you to sign in or verify, so you do the sign-in step. Once you're signed in, I can fill in the details in Chrome. Each account creation is approved one at a time.

- [x] **Google Search Console**: DONE 2026-12-22. Property `https://wardconsultingco.com/` (Ward Consulting Google account) verified with the HTML meta tag in app/layout.tsx; don't remove that tag. Sitemap resubmitted, and indexing requested for the Murfreesboro, Nashville, training and checklist pages. www and http redirect to this address, so the URL-prefix property covers the whole site. A Domain property (DNS TXT, same token) was also started but needs a Namecheap sign-in to finish; it's optional. Original steps, for reference:
  1. Add the property `wardconsultingco.com` as a **Domain** property.
  2. Google shows a TXT record. Add it in Namecheap under Advanced DNS as a new TXT record on `@`. Don't touch the existing email-forwarding SPF record.
  3. After it verifies, go to Sitemaps and submit `https://wardconsultingco.com/sitemap.xml`.
  4. Use URL Inspection → Request indexing for the three new pages and the checklist guide once they're live.
- [x] **Bing Webmaster Tools**: DONE 2026-12-22. Signed in with the Ward Consulting Google account and imported the site and sitemap from Search Console (Bing has view-only Search Console access). Homepage and the four new pages submitted through URL Submission (limit: 100 a day). Original steps:
  1. Sign in and choose **Import from Google Search Console**. That brings over the verified site and sitemap in one step.
  2. Bing's index also feeds ChatGPT search and Copilot, so this one matters for AI answers.
- [ ] **Bing Places for Business** (bingplaces.com)
  1. Choose to import from Google Business Profile once the Google listing is verified and the edits under review are approved.
  2. Check the imported details against the table above, and confirm the address is hidden (service area only).
- [ ] **Apple Business Connect** (businessconnect.apple.com)
  1. Sign in with an Apple ID. Use a business one if you have it; don't use one tied to your personal name in a way that shows publicly.
  2. Before finishing, check whether it lets you list as a service-area business without a public street address. **If it requires a public home address, stop and skip Apple for now.**
- [ ] **Nextdoor Business Page** (business.nextdoor.com): free. Needs a Nextdoor account; the business page shows the business name, not yours. Optional.
- [ ] **Alignable** (alignable.com): free tier, popular with local small businesses. Optional.

**Skip for now (they cost money or need a person's name):** Chamber of Commerce membership (paid), BBB Accreditation (paid; a free basic listing may already exist), Yelp ads. Yelp's free listing is fine later, but Yelp tends to push paid ads; leave it until there's a first review.

## Google Business Profile posts (4 weeks, one a week)

**Status (2026-12-22):** Week 1 published Dec 22. Weeks 2-4 scheduled in Google Business Profile for Dec 29, Jan 5 and Jan 12 at 9:00 AM (Google runs them; nothing on this computer needs to be on). Google reviews each post before it shows.

Post as the business (no owner name). Each post uses the "Learn more" button. Links carry `utm_source=google&utm_medium=organic&utm_campaign=gbp_posts` so GA4 shows which posts bring visits. Suggested days: Tuesdays, starting after the GBP edits under review are approved.

### Week 1: the free checklist

> Want to try AI in your business without a big project? We put together a free one-page checklist: 10 everyday tasks you can hand to ChatGPT or Claude this week, from turning a voice memo into a job summary to following up on a quote that went quiet.
>
> Each task comes with what to type and what to check before you use the result, plus a short list of things you should never paste into an AI tool. No email needed to download it.

Button: Learn more → `https://wardconsultingco.com/guides/ai-tasks-checklist?utm_source=google&utm_medium=organic&utm_campaign=gbp_posts&utm_content=checklist`

### Week 2: team setup and training

> Most small teams already use ChatGPT or Claude, each person in their own way, often on personal accounts. A proper setup changes that: the right business plan, instructions written for your work, clear rules about client information, and hands-on training using your real tasks.
>
> We do this for small businesses across Murfreesboro, Nashville and Middle Tennessee. The first consultation is free.

Button: Learn more → `https://wardconsultingco.com/chatgpt-claude-training?utm_source=google&utm_medium=organic&utm_campaign=gbp_posts&utm_content=training`

### Week 3: one practical tip

> A quick AI tip for anyone who writes the same replies every week: give ChatGPT or Claude your own answers to the five questions customers ask most, then ask it to reply to new messages using only those answers. You get a fast first draft in your words, and it can't make up prices or promises you never gave it.
>
> Read it over before you send, and keep personal details like account numbers out of it.

Button: Learn more → `https://wardconsultingco.com/guides/first-workflow-to-automate?utm_source=google&utm_medium=organic&utm_campaign=gbp_posts&utm_content=tip_replies`

### Week 4: local, and the Opportunity Finder

> Not sure where AI could help your business? Our free AI Opportunity Finder asks seven quick questions about how your business runs and shows you one practical place to start, right away. No name or email needed to see your result.
>
> We're based in Murfreesboro and work with small businesses across Rutherford County and Middle Tennessee.

Button: Learn more → `https://wardconsultingco.com/ai-opportunity-finder?utm_source=google&utm_medium=organic&utm_campaign=gbp_posts&utm_content=finder`

### Week 5 (Tue Jan 19, 9:00 AM): ChatGPT vs Claude guide. Approved and scheduled 2026-12-24.

> ChatGPT or Claude: which one should your business use? We wrote a plain-English comparison for small business owners: what each plan costs (the business plans are the same price), how each one handles your data, the one difference that matters if you're a one-person shop, and a simple one-week test to pick the right one for your team.
>
> We set up both, so there's no sales pitch for either.

Button: Learn more → `https://wardconsultingco.com/guides/chatgpt-vs-claude-small-business?utm_source=google&utm_medium=organic&utm_campaign=gbp_posts&utm_content=chatgpt_vs_claude`

### Week 6 (Tue Jan 26, 9:00 AM): Claude + QuickBooks guide. Approved and scheduled 2026-12-24.

> Use QuickBooks Online? Claude can now connect to it through Intuit's official connector, so you can ask "Who owes us money?" in plain English and have it draft invoices and payment reminders for you to check before anything goes out.
>
> Our step-by-step guide covers the setup, the permission settings we recommend so nothing changes without your OK, and how to move over if you used the older connector.

Button: Learn more → `https://wardconsultingco.com/guides/connect-claude-to-quickbooks?utm_source=google&utm_medium=organic&utm_campaign=gbp_posts&utm_content=claude_quickbooks`

### Week 7 (Tue Feb 2, 9:00 AM): ChatGPT quotes guide. Approved and scheduled 2026-12-24.

> Writing quotes by hand? AI can turn a few job notes or a voice memo into a clear, professional quote with your scope, terms and timeline, while you stay in charge of the prices. Our free guide shows how to set it up once in ChatGPT or Claude, with example instructions you can copy and a checklist to run before any quote goes out.

Button: Learn more → `https://wardconsultingco.com/guides/chatgpt-quotes-and-estimates?utm_source=google&utm_medium=organic&utm_campaign=gbp_posts&utm_content=chatgpt_quotes`

### Week 8 (Tue Feb 9, 9:00 AM): HVAC and plumbing guide. Approved and scheduled 2026-12-24.

> Run an HVAC or plumbing business? Our new guide covers where AI actually helps in a trade business: turning job notes into customer-friendly summaries, quotes, tune-up reminders and review replies. It also shows how to check the AI features already built into software like Housecall Pro, Jobber and ServiceTitan before paying for anything new, and what to keep in human hands.
>
> We're based in Murfreesboro and work with home-service businesses across Middle Tennessee.

Button: Learn more → `https://wardconsultingco.com/guides/ai-for-hvac-and-plumbing?utm_source=google&utm_medium=organic&utm_campaign=gbp_posts&utm_content=hvac_plumbing`

## Checks before anything goes out

- Leads with AI; no owner name; no OpenAI/Anthropic partnership claims; integrations say "where supported".
- No prices, results, clients or reviews we don't have; never says a business misses calls or loses work.
- Home address hidden on every listing.

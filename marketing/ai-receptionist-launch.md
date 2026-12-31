# AI Phone Receptionist: launch drafts (December 17, 2026)

Status: the Facebook post was **approved and scheduled for Wed Dec 23, 2026, 11:30 AM CT**. **Edited 2026-12-31 (owner):** the sentence "It's a new service for us, so every setup starts with a free consultation to see whether it's the right fit." was removed from the published post (never describe a service as new for us) (text and link only, no image). The ad stays a **draft on hold**: the owner said not to start it yet.

## 1. Facebook post (scheduled Dec 23, 11:30 AM CT)

> Ever called a business, gotten voicemail, and just called the next one on the list?
>
> For a lot of small businesses, the phone rings at the worst times: on a job, with a customer, after hours. An AI phone receptionist can pick up when your team can't.
>
> What it can help with:
> • Answering common questions like hours, services and service area
> • Taking each caller's name, number and what they need
> • Sending you a short summary after every call
> • Booking appointments into supported calendars
> • Passing calls that can't wait to a real person
>
> It tells callers they're speaking with an AI assistant, and it runs in an account in your business's name, so you stay in control.
>
> How we handle it: we learn how calls come into your business today, set the receptionist up around your services and hours, test it with you, and only then connect it to your phone line. Ongoing management is optional.
>
> Learn more or request a free consultation:
> https://wardconsultingco.com/services?utm_source=facebook&utm_medium=social&utm_campaign=organic_posts#ai-receptionist

Suggested timing: a weekday at 11:30 AM CT. The open slots are between the posts already scheduled for Dec 18, Dec 22, Dec 29, Jan 5 and Jan 8. A good choice is **Wed Dec 23** or **Thu Dec 31**.

Image: a simple branded graphic (navy background, "AI Phone Receptionist" plus "Answer more calls, even when your team can't") made from the existing brand assets. It's not made yet; it'll be produced once the copy is approved.

## 2. Facebook ad concept (draft, not built in Ads Manager)

| Field | Draft |
|---|---|
| Primary text | How many customer calls does your business miss? An AI phone receptionist can help answer calls, capture customer information, and handle routine questions when your team is busy. Ward Consulting helps small businesses get these systems set up and connected to their operations. |
| Headline | AI Phone Receptionist Setup |
| Description | Free consultation · Middle Tennessee |
| CTA button | Learn More |
| Website URL | `https://wardconsultingco.com/services#ai-receptionist` |
| URL parameters | `utm_source=facebook&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_term={{adset.name}}&utm_content={{ad.name}}` |
| Conversion | Website Lead (same Pixel 1476403103960427 `Lead` event and GA4 `generate_lead` as today) |

**Recommended structure: a separate campaign** (for example `ai-receptionist-jan`), not a new ad inside the running campaign.
- Adding an ad to the current ad set would restart its learning and split its budget.
- A separate campaign keeps the AI Consulting results clean, so the two angles can be compared.
- Same audience as today: Murfreesboro +35 mi, age 25+, Facebook placements only.

**Timing and budget.** The ad account has a $150 spending limit. Running both campaigns at once would reach that limit sooner.
- **Option A (recommended):** start this campaign when the current one ends on Dec 30, at the same $10/day. Total spend stays the same.
- **Option B:** run both from now on. This would mean raising the spending limit.
- Either option needs your approval.

**Creative.** Use a static image first: a phone-call notification card with "New caller: Sarah, AC not cooling, Smyrna." It's labeled "Illustrative example", in the same style as the website's videos.
- Don't reuse the earlier robotic-voice video.
- Show no fake recordings.

**Optional video concept** (proposal only, not to be produced yet). A 15–20 second motion graphic:
- A phone rings next to an empty truck seat.
- A call is answered on screen.
- A summary card slides into a phone notification.
- End card: "Answer more calls, even when your team can't. Free consultation."
- Text only, or text plus the approved Orpheus "tara" voice.
- Labeled illustrative, with no claim that it's a real call.

## 3. What the marketing claims, and what backs it

Checked on December 17, 2026 against the platforms' own documentation (Retell AI, Vapi, Synthflow).

| Claim used | Basis |
|---|---|
| Answers calls on a new number or calls forwarded from your line | Standard: buy a number on the platform, or bring your own number via SIP/Twilio. Forwarding works through the carrier. |
| Answers common questions | Standard: a knowledge base from website pages and documents. |
| Captures caller details and sends summaries | Standard: post-call summary and custom fields. Delivery by email, text or CRM uses webhooks or integrations. |
| Books into supported calendars | Integration: Google Calendar, Cal.com and Calendly on Retell. Other systems are checked per client. |
| Transfers to a person | Standard: warm and cold transfer. **Business-hours routing is not a documented built-in on Retell.** It needs per-client setup through prompt rules or an integration. |
| Tells callers it's AI; recording disclosed | Configured by us in the greeting. No platform enforces it. |
| Urgent calls go to a person | Configured transfer rules. Must be tested for every client. |

**Not claimed anywhere, and not validated yet:** existing clients or results, a live demo, uptime, savings, HIPAA-suitable setups, 911 handling, pricing, or any platform partnership.

**Healthcare and legal:** the SDR never pitches this service to healthcare practices. Law offices were already excluded.

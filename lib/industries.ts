// Industry pages. Copy rules: no results we haven't produced, no client names, no prices; integrations are
// always "where supported"; every opportunity says what it can't do. Services link to the existing offers.

export type Industry = {
  slug: string;
  finderIndustry: string; // lib/finder.ts industry id
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  intro: string;
  whoFor: string;
  processes: { title: string; text: string }[];
  opportunities: { title: string; how: string; limit: string; service: { label: string; href: string } }[];
  limits: string[];
  start: { title: string; text: string }[];
  guides: { label: string; href: string }[];
};

const implementation = [
  { title: "A free 15-minute call", text: "You tell us where the time goes. We tell you honestly whether AI or automation fits, or whether something simpler would do." },
  { title: "A closer look at one task", text: "We look at how the work is done today, the software you already pay for, and what a good result would look like." },
  { title: "A written scope and upfront quote", text: "One clear first project, what's included, what isn't, and the price before any work starts." },
  { title: "Setup in your accounts", text: "Everything is set up in your business's name, so you own the tools, the data and the logins." },
  { title: "Testing with real examples", text: "We try it on your real emails, calls or documents and adjust until it's reliable. Nothing goes live untested." },
  { title: "Training and a written handoff", text: "Hands-on training for whoever will use it, a one-page guide, and a check-in once it's been running for a couple of weeks." },
];

export const industryPages: Industry[] = [
  {
    slug: "ai-for-home-service-businesses",
    finderIndustry: "home-service",
    metaTitle: "AI for Home Service Businesses in Middle Tennessee | Ward Consulting",
    metaDescription:
      "Practical AI for HVAC, plumbing, electrical, roofing, landscaping and cleaning businesses: answering missed calls, replying to new inquiries, following up on quotes and asking for reviews. What it can do, what it can't, and how to start.",
    eyebrow: "Home & trade services",
    title: "AI for home service businesses, starting with the phone and the follow-up",
    intro:
      "In a trade business the office work happens between jobs, often from the truck. Calls go to voicemail while you're on a roof, quotes go out and nobody follows up, and the paperwork waits until evening. That gap between the call, the job and getting paid is where AI and simple automation help most.",
    whoFor: "HVAC, plumbing, electrical, roofing, landscaping, cleaning, pest control, painting and other trades, usually with 1 to 50 people, in Murfreesboro, Smyrna, Nashville and the rest of Middle Tennessee.",
    processes: [
      { title: "Calls you can't take", text: "Calls during a job, after hours and on weekends. A missed call from a new customer often means they call the next business on the list." },
      { title: "New inquiries", text: "Website forms, Facebook messages and emails that wait hours for a reply because everyone's in the field." },
      { title: "Quotes and estimates", text: "Written up at night, sent, then forgotten unless someone remembers to follow up." },
      { title: "Scheduling and reminders", text: "Back-and-forth calls and texts to find a time, and no-shows when nobody confirmed." },
      { title: "Job notes and invoices", text: "Notes from the field retyped into an invoice or your job software, sometimes days later." },
      { title: "Reviews", text: "Happy customers who would leave a review, but nobody asked at the right moment." },
    ],
    opportunities: [
      {
        title: "Answer the calls you miss",
        how: "An AI receptionist answers missed or after-hours calls in your business's name, handles common questions from answers you approve, takes the caller's details and texts you a summary. Urgent calls transfer to you.",
        limit: "It tells callers it's an AI assistant. It doesn't diagnose problems, quote prices you haven't approved or promise times. It's a newer service for us, so every setup is tested with you before it takes a real call.",
        service: { label: "AI Phone Receptionist Setup", href: "/services#ai-receptionist" },
      },
      {
        title: "Reply to every new inquiry within minutes",
        how: "Every form, email or message lands in one tracker. The customer gets an instant confirmation from your business email, you get an alert, and AI drafts the first reply for you to check and send.",
        limit: "A person still reads and sends the reply. It speeds you up; it doesn't decide which jobs to take.",
        service: { label: "Customer & Sales Automation", href: "/services#customer-automation" },
      },
      {
        title: "Follow up on quotes automatically",
        how: "Each quote is logged with a date. If the customer hasn't answered after a few days, a polite follow-up in your words goes out, or lands in your inbox ready to send. AI can also turn rough notes into a clean quote write-up.",
        limit: "Prices and scope are always yours to check. Follow-ups stop as soon as the customer replies.",
        service: { label: "Customer & Sales Automation", href: "/services#customer-automation" },
      },
      {
        title: "Turn job notes into paperwork",
        how: "Notes or voice memos from the field become a clean job summary or invoice draft, sent to QuickBooks or your invoicing tool through supported integrations.",
        limit: "What's possible depends on your job software and its official integrations. Every amount is checked before an invoice goes out.",
        service: { label: "Business Process Automation", href: "/services#process-automation" },
      },
      {
        title: "Ask every customer for a review",
        how: "When a job is marked done, a short thank-you with your Google review link goes out once, from your business, in your words.",
        limit: "Google's rules don't allow paying or rewarding customers for reviews, or asking only the happy ones. We set it up to ask everyone, the same way.",
        service: { label: "Customer & Sales Automation", href: "/services#customer-automation" },
      },
    ],
    limits: [
      "We work with the software you have. If you already use job software such as Jobber, Housecall Pro or ServiceTitan, we switch on and set up what it already does before adding anything.",
      "AI doesn't do the trade work, diagnose a problem over the phone or set prices.",
      "Anything a customer sees (a quote, an invoice, a reply) is checked by a person, at least until you trust it.",
      "Some ideas aren't worth it. If a task takes an hour a week, we'll tell you to leave it alone.",
    ],
    start: implementation,
    guides: [
      { label: "What can an AI phone receptionist actually do?", href: "/guides/ai-phone-receptionist" },
      { label: "How to find your first workflow worth automating", href: "/guides/first-workflow-to-automate" },
    ],
  },
  {
    slug: "ai-for-professional-offices",
    finderIndustry: "professional-office",
    metaTitle: "AI for Small Professional Offices in Middle Tennessee | Ward Consulting",
    metaDescription:
      "Practical AI for accounting and bookkeeping practices, independent insurance agencies, real estate and property management offices and consultants: email, documents, meeting notes, intake and reports, with confidentiality built in.",
    eyebrow: "Professional offices",
    title: "AI for small professional offices, without putting client trust at risk",
    intro:
      "In a small office the work that piles up is writing: replies, letters, proposals, meeting notes, reports. Most of it follows a pattern, which is exactly what AI tools are good at drafting. The catch is confidentiality and accuracy, so the setup matters as much as the tool.",
    whoFor:
      "Accounting and bookkeeping practices, independent insurance agencies, real estate and property management offices, consultants and other small offices, usually with 1 to 50 people, in Middle Tennessee or anywhere remotely.",
    processes: [
      { title: "Email and client questions", text: "The same questions answered in slightly different words, many times a week." },
      { title: "Routine documents", text: "Engagement letters, proposals, renewal reminders and summaries written from scratch each time." },
      { title: "Meetings and calls", text: "Notes typed up afterward, and follow-ups that depend on someone's memory." },
      { title: "Typing the same data twice", text: "Details copied from email or forms into QuickBooks, a CRM or a spreadsheet." },
      { title: "Monthly reports", text: "Numbers pulled together by hand from several places." },
      { title: "New client intake", text: "Paper forms or back-and-forth email to collect details and documents." },
    ],
    opportunities: [
      {
        title: "Draft replies from approved answers",
        how: "ChatGPT or Claude set up on a business plan for your team, with instructions written for your office and a library of approved answers. It drafts replies and summarizes long threads; your team edits and sends.",
        limit: "Every reply is reviewed before it's sent. It doesn't give professional advice; your people do.",
        service: { label: "AI Quick Start", href: "/?service=ai-quick-start#contact" },
      },
      {
        title: "First drafts of routine documents",
        how: "Reusable instructions and templates for each document you write often. Staff give it the facts, and it drafts in your format and tone.",
        limit: "Facts, figures and anything with legal, tax or financial weight are checked by a qualified person. We don't give legal, tax or accounting advice.",
        service: { label: "AI Quick Start", href: "/?service=ai-quick-start#contact" },
      },
      {
        title: "Meeting and call summaries",
        how: "Notes or approved transcripts become a short summary, decisions and a follow-up list, dropped into your task list or CRM where supported.",
        limit: "Recording a call needs the right consent, and some conversations shouldn't be recorded or summarized at all. We set those rules with you.",
        service: { label: "AI Quick Start", href: "/?service=ai-quick-start#contact" },
      },
      {
        title: "Online intake that fills in your records",
        how: "New clients fill in one online form. Their details land in your tracker or system, they get a confirmation, and missing items get a reminder.",
        limit: "Sensitive information (tax IDs, financial account numbers) is collected only through tools approved for it, not a general form or an AI chat.",
        service: { label: "Customer & Sales Automation", href: "/services#customer-automation" },
      },
      {
        title: "Reports that build themselves",
        how: "The numbers you pull together by hand are collected on a schedule into one sheet or dashboard, with an optional plain-English summary of what changed.",
        limit: "The numbers are checked against the source the first few times, and any decision based on them stays yours.",
        service: { label: "Business Process Automation", href: "/services#process-automation" },
      },
    ],
    limits: [
      "Use business plans, not personal accounts. OpenAI and Anthropic both say they don't train their models on data from their business plans by default; check the current terms for the plan you choose.",
      "Decide upfront what never goes into an AI tool (for example tax IDs and account numbers), and write it down for the team.",
      "Your professional and licensing rules still apply. AI drafts; a qualified person decides.",
      "Integrations depend on your software and plan. We check what's officially supported before recommending anything.",
    ],
    start: implementation,
    guides: [
      { label: "How to find your first workflow worth automating", href: "/guides/first-workflow-to-automate" },
      { label: "What does AI implementation cost a small business?", href: "/guides/ai-implementation-cost" },
    ],
  },
];

export function industryBySlug(slug: string) {
  return industryPages.find((i) => i.slug === slug);
}

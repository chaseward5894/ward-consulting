// Industry pages. Copy rules: no results we haven't produced, no client names, no prices; integrations are
// always "where supported"; every opportunity says what it can't do. Services link to the existing offers.

export type Industry = {
  slug: string;
  finderIndustry: string; // lib/finder.ts industry id, or "" to let the quiz ask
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
      "Practical AI for HVAC, plumbing, electrical, roofing, landscaping and cleaning businesses: covering calls you can't take, replying to new inquiries, following up on quotes and asking for reviews. What it can do, what it can't, and how to start.",
    eyebrow: "Home & trade services",
    title: "AI for home service businesses, starting with the phone and the follow-up",
    intro:
      "In a trade business the office work happens between jobs, often from the truck. The phone rings while you're on a roof, quotes go out and wait for a follow-up, and the paperwork waits until evening. That gap between the call, the job and getting paid is where AI and simple automation help most.",
    whoFor: "HVAC, plumbing, electrical, roofing, landscaping, cleaning, pest control, painting and other trades, usually with 1 to 50 people, in Murfreesboro, Smyrna, Nashville and the rest of Middle Tennessee.",
    processes: [
      { title: "Calls you can't take", text: "Calls during a job, after hours and on weekends. If a new customer can't reach anyone, they may call the next business on the list." },
      { title: "New inquiries", text: "Website forms, Facebook messages and emails that wait hours for a reply because everyone's in the field." },
      { title: "Quotes and estimates", text: "Written up at night, sent, then forgotten unless someone remembers to follow up." },
      { title: "Scheduling and reminders", text: "Back-and-forth calls and texts to find a time, and no-shows when nobody confirmed." },
      { title: "Job notes and invoices", text: "Notes from the field retyped into an invoice or your job software, sometimes days later." },
      { title: "Reviews", text: "Happy customers who would leave a review, but nobody asked at the right moment." },
    ],
    opportunities: [
      {
        title: "Cover the calls you can't take",
        how: "An AI receptionist answers the calls you can't get to, or every call after hours, in your business's name, handles common questions from answers you approve, takes the caller's details and texts you a summary. Urgent calls transfer to you.",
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
      { label: "AI for HVAC and plumbing businesses: where to start", href: "/guides/ai-for-hvac-and-plumbing" },
      { label: "How to use ChatGPT to write quotes and estimates", href: "/guides/chatgpt-quotes-and-estimates" },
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
  {
    slug: "ai-for-quickbooks",
    finderIndustry: "",
    metaTitle: "AI for QuickBooks: Connect Claude to QuickBooks Online | Ward Consulting",
    metaDescription:
      "Claude can now connect to QuickBooks Online through Intuit's official connector. What it can do for a small business (reports in plain English, invoice reminders, estimates from emails, a weekly money summary), what it can't, and how to set it up safely.",
    eyebrow: "QuickBooks & bookkeeping",
    title: "AI for QuickBooks, with a person still in charge of the books",
    intro:
      "Most small businesses already keep their numbers in QuickBooks. The hours go into the work around it: chasing unpaid invoices, pulling reports, turning emails into estimates and getting things ready for the bookkeeper. Claude can now connect to QuickBooks Online through Intuit's official connector, so it can read your reports and draft invoices, estimates and reminders for you to check. We set that up safely and train your team to use it.",
    whoFor:
      "Small businesses that use QuickBooks Online, and the office managers and bookkeepers who work in it, usually with 1 to 50 people, in Murfreesboro, Nashville and the rest of Middle Tennessee, or anywhere remotely.",
    processes: [
      { title: "Chasing unpaid invoices", text: "Checking who's overdue, deciding who to nudge and writing the same reminder again and again." },
      { title: "Estimates and invoices", text: "Retyping what a customer asked for in an email into an estimate, then into an invoice." },
      { title: "\"How are we doing?\"", text: "Running reports and digging through them to answer a simple question about cash, sales or bills." },
      { title: "Bills coming due", text: "Keeping track of what's due when, so nothing is paid late and nothing is paid twice." },
      { title: "Month-end prep", text: "Gathering the open questions, missing receipts and odd transactions for your bookkeeper or CPA." },
      { title: "Typing the same data twice", text: "Customer details and job notes copied by hand from email, forms or job software into QuickBooks." },
    ],
    opportunities: [
      {
        title: "Ask your books questions in plain English",
        how: "Once Claude is connected to QuickBooks, you can ask things like \"Who owes us money, and how overdue is each one?\", \"How did this month compare to last month?\" or \"Which bills are due in the next two weeks?\" and get an answer drawn from your QuickBooks reports.",
        limit: "Answers are only as current as your books. It explains what's in QuickBooks; it doesn't give accounting or tax advice, and your accountant still owns the books.",
        service: { label: "AI Quick Start", href: "/?service=ai-quick-start#contact" },
      },
      {
        title: "Overdue-invoice reminders in your words",
        how: "Claude finds overdue invoices and drafts a reminder for each one, polite at first and firmer as it ages, written the way you'd say it. You read them and choose which go out.",
        limit: "Nothing is sent without your OK until you trust it. You decide who's left out, like a customer you're already talking to.",
        service: { label: "Customer & Sales Automation", href: "/services#customer-automation" },
      },
      {
        title: "Turn a customer email into an estimate or invoice",
        how: "Give Claude a customer's email thread and it drafts the matching estimate or invoice in QuickBooks, with the customer, items and notes filled in.",
        limit: "Prices, tax and terms are always checked by a person before anything goes to a customer.",
        service: { label: "Customer & Sales Automation", href: "/services#customer-automation" },
      },
      {
        title: "A one-page money summary every week",
        how: "On a schedule you pick, a short summary lands in your inbox: cash on hand, what came in, what's overdue and what's due soon, in plain English.",
        limit: "For the first few weeks we check the numbers against QuickBooks together. Any decision based on them stays yours.",
        service: { label: "Business Process Automation", href: "/services#process-automation" },
      },
      {
        title: "A cleaner handoff to your bookkeeper",
        how: "Before month-end, Claude pulls together a list of uncategorized transactions, open questions and missing details, so your bookkeeper or CPA gets one tidy list instead of a pile of emails.",
        limit: "How things are categorized, and anything with a tax effect, is your bookkeeper's or CPA's call. We don't give accounting or tax advice.",
        service: { label: "Business Process Automation", href: "/services#process-automation" },
      },
    ],
    limits: [
      "This uses Intuit's official QuickBooks connector for Claude, which covers QuickBooks Online in the US. What it can do depends on your QuickBooks plan, and if you're on QuickBooks Desktop we'll tell you honestly what's possible.",
      "Connector names and features change. Intuit is moving users to a new QuickBooks connector in January 2027, and we always set up the current official one. Ward Consulting isn't affiliated with Intuit or Anthropic.",
      "Claude works with the access of the person who signs in. We set it up with only the access that task needs, where your plan allows, and have it ask before it changes records or sends anything to a customer.",
      "Use a business plan, not a personal account, and decide upfront what never goes into an AI tool, such as bank account numbers and tax IDs.",
      "On Xero or NetSuite instead? Both have their own official Claude connectors (Xero's is read-only), so much of this still applies, where supported.",
    ],
    start: implementation,
    guides: [
      { label: "How to connect Claude to QuickBooks Online, step by step", href: "/guides/connect-claude-to-quickbooks" },
      { label: "10 tasks to hand to ChatGPT or Claude this week (free checklist)", href: "/guides/ai-tasks-checklist" },
      { label: "How to find your first workflow worth automating", href: "/guides/first-workflow-to-automate" },
    ],
  },
];

export function industryBySlug(slug: string) {
  return industryPages.find((i) => i.slug === slug);
}

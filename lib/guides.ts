// Educational guides. Rules: every price or rule we cite links to its official source with the date we checked
// it; worked examples show their assumptions; no Ward Consulting prices (every project is quoted after a free
// call); no legal, tax or accounting advice; no results we haven't produced.

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; caption: string; head: string[]; rows: string[][] }
  | { type: "note"; text: string };

export type Guide = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  updated: string; // ISO date the facts were checked
  readMinutes: number;
  summary: string[]; // "The short version"
  body: Block[];
  sources: { label: string; url: string }[];
  finderIndustry?: string;
  download?: { label: string; href: string }; // optional printable version in /public
};

const CHECKED = "December 2026";

export const guides: Guide[] = [
  {
    slug: "ai-implementation-cost",
    title: "What does AI implementation cost a small business?",
    metaTitle: "What Does AI Implementation Cost a Small Business? | Ward Consulting",
    description:
      "The four parts of what AI really costs a small business: the tools, the setup work, your team's time and upkeep. Published tool prices, worked examples with their assumptions, and what to ask for in a quote.",
    updated: "2026-12-21",
    readMinutes: 7,
    summary: [
      "AI costs a small business in four places: the tools, the setup work, your team's time, and keeping it running.",
      "The tools are usually the smallest and most predictable part. Business plans for ChatGPT and Claude both list standard seats at $25 per person per month, or $20 billed annually (checked " + CHECKED + ").",
      "Setup work varies the most. It depends on how many systems are involved, whether official integrations exist, and how much testing a customer-facing task needs.",
      "Saved hours only turn into money if they replace paid time, avoid a hire, or let you take on work you're turning away. If none of those apply, be honest that the payoff is time back, not dollars.",
    ],
    body: [
      { type: "h2", text: "1. The tools" },
      {
        type: "p",
        text: "Most small businesses start with an AI assistant on a business plan, rather than a personal account. Business plans keep your company's data out of model training by default and let you manage who has access. These are the published list prices for the two most common choices:",
      },
      {
        type: "table",
        caption: `Published list prices, checked ${CHECKED}. Prices change; check the vendor's page before you budget.`,
        head: ["Tool", "Price", "Billed"],
        rows: [
          ["ChatGPT Business, standard seat", "$25 per user per month", "Monthly"],
          ["ChatGPT Business, standard seat", "$20 per user per month", "Annually"],
          ["Claude Team, standard seat", "$25 per seat per month", "Monthly"],
          ["Claude Team, standard seat", "$20 per seat per month", "Annually"],
          ["AI voice platform (example: Retell AI)", "$0.07 to $0.44 per minute, depending on the voice, model and add-ons chosen", "By usage"],
        ],
      },
      {
        type: "p",
        text: "Both companies also sell premium seats with more usage, for people who use the tools heavily. Most teams don't need them on day one. Automation tools that move information between apps usually have free plans with limits and paid plans priced by volume. Often the software you already pay for can do part of the job before you add anything.",
      },
      { type: "h3", text: "Worked example: a four-person office" },
      {
        type: "ul",
        items: [
          "Assumption: all four people get a standard seat on a business plan.",
          "Billed monthly: 4 × $25 = $100 a month.",
          "Billed annually: 4 × $20 = $80 a month, paid for the year upfront.",
          "Not included: any setup work, and any integration or automation tools you choose to add.",
        ],
      },
      { type: "h3", text: "Worked example: an AI phone receptionist's usage" },
      {
        type: "ul",
        items: [
          "Assumption: 60 answered calls a month at 2 minutes each = 120 minutes.",
          "At $0.10 to $0.20 a minute: about $12 to $24 a month in usage.",
          "At the top of the listed range ($0.44 a minute): about $53 a month.",
          "Add the phone number and call charges, which depend on your setup. Usage rises and falls with your call volume.",
        ],
      },
      { type: "h2", text: "2. The setup work" },
      {
        type: "p",
        text: "This is the part that varies most, because it depends on your business rather than the tool. What makes a project bigger:",
      },
      {
        type: "ul",
        items: [
          "How many systems are involved. One AI assistant for drafting emails is simple; connecting it to your accounting software and CRM is not.",
          "Whether official integrations exist. If your software supports a connection, it's quicker and more reliable than a workaround.",
          "How clean the information is. Tidy spreadsheets and consistent forms are easy to build on; scattered notes and paper need a first step.",
          "Who sees the output. Anything a customer sees (a reply, a quote, a phone call) needs more testing than something only your team reads.",
          "How many people need training, and how different their jobs are.",
        ],
      },
      {
        type: "p",
        text: "Consultants usually charge in one of three ways: a fixed price for a defined project, an hourly rate, or a monthly retainer for ongoing work. For a first project, a fixed scope is usually the safest choice, because you know the total before you start.",
      },
      { type: "h3", text: "What a good quote includes" },
      {
        type: "ul",
        items: [
          "A written scope: exactly what will be set up, and what won't.",
          "Who owns the accounts. The tools, logins and data should be in your business's name.",
          "Testing with your real examples before anything goes live.",
          "Training for the people who'll use it, and a written guide.",
          "What support looks like after handoff, and what it costs.",
        ],
      },
      {
        type: "note",
        text: "We don't publish prices because two projects with the same name can be very different jobs. After a free consultation you get a written scope and an upfront quote, and the first project is deliberately small.",
      },
      { type: "h2", text: "3. Your team's time" },
      {
        type: "p",
        text: "Even when someone else does the setup, plan for some of your own time: a kickoff conversation, gathering a few real examples (emails, documents, call scenarios), checking test results, and a training session. Skipping this is the most common reason an AI tool gets abandoned after a month.",
      },
      { type: "h2", text: "4. Keeping it running" },
      {
        type: "ul",
        items: [
          "Subscriptions recur monthly or yearly. Review seats every few months and remove the ones nobody uses.",
          "AI tools change quickly. Instructions and approved answers need an occasional refresh as your services and prices change.",
          "Usage-based tools, like an AI receptionist, cost more as volume grows. That's usually a good sign, but keep an eye on it.",
        ],
      },
      { type: "h2", text: "Is it worth it?" },
      {
        type: "p",
        text: "Start with the hours, then be honest about whether they become money. Saved time turns into money in three ways: it replaces time you pay for, it means you don't need to hire, or it lets you take on work you're currently turning away. Count only one of them for any task, so you don't add up the same hours twice.",
      },
      {
        type: "ul",
        items: [
          "Illustrative example: a setup frees 3 hours a week of an employee's time, and that employee costs the business $25 an hour including taxes.",
          "3 hours × $25 × 52 weeks = $3,900 a year, but only if those hours go to work that matters. If they disappear into the day, the honest value is time back, not $3,900.",
          "Compare that with the tool cost plus the setup, and you have a payback period you can actually defend.",
        ],
      },
      { type: "h2", text: "Warning signs" },
      {
        type: "ul",
        items: [
          "A long contract before you've seen anything work.",
          "Accounts or data set up in the consultant's name instead of yours.",
          "Guaranteed savings or results, especially with no look at your numbers.",
          "Custom-built software for a problem an existing subscription already solves.",
        ],
      },
      {
        type: "p",
        text: "If you're in Murfreesboro, Smyrna, Nashville or elsewhere in Middle Tennessee, we can look at this with you in person; anywhere else, remotely. Either way, the first conversation is free.",
      },
    ],
    sources: [
      { label: "OpenAI: ChatGPT Business pricing", url: "https://openai.com/business/pricing/" },
      { label: "OpenAI Help: ChatGPT Business FAQ", url: "https://help.openai.com/en/articles/8542115-chatgpt-business-general-faq" },
      { label: "OpenAI Help: data and privacy in ChatGPT Business", url: "https://help.openai.com/en/articles/8798634-managing-data-sharing-and-privacy-in-chatgpt-business" },
      { label: "Anthropic: Claude plans and pricing", url: "https://claude.com/pricing" },
      { label: "Anthropic Privacy Center: is my data used for model training?", url: "https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training" },
      { label: "Retell AI: pricing", url: "https://www.retellai.com/pricing" },
    ],
  },
  {
    slug: "first-workflow-to-automate",
    title: "How to find your first workflow worth automating",
    metaTitle: "How to Find Your First Workflow Worth Automating | Ward Consulting",
    description:
      "A practical way for small business owners to pick the first task to hand to AI or automation: list a week of repeated work, score it on five questions, fix the process first, then run a small pilot.",
    updated: "2026-12-21",
    readMinutes: 6,
    finderIndustry: "",
    summary: [
      "Start with one task, not a company-wide AI plan.",
      "The best first task happens every week, follows a pattern, starts from information that's already digital, has mistakes that are easy to catch, and can be measured.",
      "Fix the process before you automate it. Automating a messy task just makes the mess faster.",
      "Run a two-week pilot and measure time before and after. Keep it only if the numbers say so.",
    ],
    body: [
      { type: "h2", text: "Why one task first" },
      {
        type: "p",
        text: "Small businesses get the most from AI when it does one real job well, rather than a little of everything. One task is cheap to try, quick to test, and easy to judge: either it saves time or it doesn't. Once it works, the second one is easier, because your team already trusts the first.",
      },
      { type: "h2", text: "Step 1: Write down a week of repeated work" },
      {
        type: "p",
        text: "For one ordinary week, keep a simple list of anything you or your team do more than once. You don't need a timer; rough numbers are enough.",
      },
      {
        type: "table",
        caption: "An example list from a small trade business",
        head: ["Task", "Who", "How often", "Time each week"],
        rows: [
          ["Calling back missed calls", "Owner", "Daily", "About 3 hours"],
          ["Following up on quotes", "Owner", "When remembered", "About 1 hour"],
          ["Typing job notes into invoices", "Office manager", "Daily", "About 4 hours"],
          ["Asking for reviews", "Nobody", "Rarely", "0 hours, but it should happen"],
        ],
      },
      { type: "h2", text: "Step 2: Score each task on five questions" },
      { type: "p", text: "Give each task 0, 1 or 2 points per question. The highest total is usually your best first project." },
      {
        type: "ol",
        items: [
          "Does it happen at least every week? (Rare tasks aren't worth setting up.)",
          "Does it follow a pattern? (The same steps, the same kind of answer, most of the time.)",
          "Does it start from information that's already digital? (Email, a form, a spreadsheet, software. Paper needs a first step.)",
          "Are mistakes easy to catch before they matter? (A drafted email you read first is low risk. A payment is not.)",
          "Can you measure it? (Time spent, how many got done, how fast customers heard back.)",
        ],
      },
      { type: "h2", text: "Step 3: Fix the process before you automate it" },
      {
        type: "p",
        text: "Before adding any tool, ask three questions about the winning task. Does it need to happen at all? Can any steps be dropped? Does everyone do it the same way? A task that five people do five different ways needs a standard version first. Sometimes this step alone saves most of the time, and no AI is needed.",
      },
      { type: "h2", text: "Step 4: Choose AI, plain automation, or both" },
      {
        type: "ul",
        items: [
          "Plain automation is best when the rule is clear: \"when a form arrives, add it to the tracker and send a confirmation.\" It's predictable and cheap.",
          "AI is best when the work involves reading or writing: drafting a reply, summarizing a call, turning rough notes into a clean write-up. A person reviews the result.",
          "Many good projects use both: automation moves the information, and AI drafts the part that needs words.",
        ],
      },
      { type: "h2", text: "Step 5: Run a two-week pilot" },
      {
        type: "ul",
        items: [
          "Write down how long the task takes now, before anything changes.",
          "Set it up for one person or one part of the business first.",
          "Check every result at the start, then spot-check once you trust it.",
          "After two weeks, compare the time and the mistakes. Keep it, adjust it or drop it.",
        ],
      },
      { type: "h2", text: "Good first projects, by type of business" },
      {
        type: "ul",
        items: [
          "Home and trade services: answering missed calls, replying to new inquiries, following up on quotes, review requests.",
          "Professional offices: drafting routine replies and documents from approved templates, meeting summaries, online client intake.",
          "Appointment-based businesses: online booking with automatic reminders, answers to common questions.",
        ],
      },
      { type: "h2", text: "What makes a bad first project" },
      {
        type: "ul",
        items: [
          "Something that happens a few times a year.",
          "A decision with real consequences (pricing, hiring, legal, medical or financial judgment) handed to AI without review.",
          "Information spread across paper, texts and memory, with no plan to fix that first.",
          "A task nobody agrees on how to do.",
        ],
      },
      {
        type: "note",
        text: "Not sure which task wins? The AI Opportunity Finder asks seven questions and suggests one, with how it would work and what it would take. You see the result right away.",
      },
    ],
    sources: [],
  },
  {
    slug: "ai-phone-receptionist",
    title: "What can an AI phone receptionist actually do?",
    metaTitle: "What Can an AI Phone Receptionist Actually Do? | Ward Consulting",
    description:
      "An honest look at AI phone receptionists for small businesses: what they handle well, what they shouldn't do, what they cost to run, the call-recording and disclosure basics, and how to tell whether one is worth it.",
    updated: "2026-12-21",
    readMinutes: 7,
    finderIndustry: "home-service",
    summary: [
      "An AI receptionist answers calls with a natural-sounding voice, using instructions and answers you approve.",
      "It's good at the predictable parts of a call: common questions, taking the caller's details, booking into supported calendars and sending you a summary.",
      "It shouldn't handle emergencies, quote prices you haven't approved, or replace a person for complicated or upset callers.",
      "Running costs are usually per minute. One major platform lists $0.07 to $0.44 a minute (checked " + CHECKED + "), plus phone charges.",
      "Whether it's worth it comes down to one number you can look up: how many calls from new customers you miss.",
    ],
    body: [
      { type: "h2", text: "What it is" },
      {
        type: "p",
        text: "An AI phone receptionist is software that answers a phone call, listens, and talks back in a natural-sounding voice. It follows instructions you set: your business name, services, hours, service area, the answers to common questions, and what to do with each kind of call. It can answer a new number, or calls forwarded from your existing line when you don't pick up.",
      },
      { type: "h2", text: "What it handles well" },
      {
        type: "ul",
        items: [
          "Answering when you can't: after hours, on weekends, or while you're on a job.",
          "Common questions: services, hours, service area, how to book.",
          "Taking a message properly: name, number, address if you want it, and what they need.",
          "Asking your qualifying questions, so you know which calls to return first.",
          "Booking into supported calendars, such as Google Calendar, where you allow it.",
          "Sending you a short summary of each call by text or email.",
          "Transferring to you or your team when a caller asks for a person or something can't wait.",
        ],
      },
      { type: "h2", text: "What it shouldn't do" },
      {
        type: "ul",
        items: [
          "Handle emergencies. A gas smell, a flooded basement or a safety issue should go straight to a person.",
          "Quote prices or promise times you haven't approved word for word.",
          "Diagnose a problem or give professional advice.",
          "Replace a person for complicated, upset or high-value callers.",
          "Be perfect. Background noise, strong accents and bad connections still cause mistakes, which is why every call gets a summary you can check.",
        ],
      },
      { type: "h2", text: "What it costs to run" },
      {
        type: "p",
        text: "Most voice platforms charge by the minute. Retell AI, for example, lists $0.07 to $0.44 a minute depending on the voice, AI model and add-ons chosen (checked " + CHECKED + "), plus phone number and call charges. You pay for the minutes it's on the phone, so cost follows your call volume.",
      },
      {
        type: "ul",
        items: [
          "Worked example. Assumptions: 60 answered calls a month, 2 minutes each, at $0.10 to $0.20 a minute.",
          "120 minutes × $0.10 to $0.20 = about $12 to $24 a month in usage, before phone charges.",
          "At the top of the listed range, $0.44 a minute, the same calls cost about $53 a month.",
          "Setup is a separate, one-time cost: writing the instructions and answers, connecting the calendar and phone line, and testing.",
        ],
      },
      {
        type: "note",
        text: "When we set one up, the voice-platform account is in your business's name and billed to you directly, so you own it. We charge for setup and testing, with optional ongoing management. It's a newer service for us, so every setup is tested with you before it takes a real call.",
      },
      { type: "h2", text: "Disclosure, recording and the rules" },
      {
        type: "ul",
        items: [
          "Tell callers they're talking to an AI assistant. It's honest, and most callers are fine with it once they know a person will follow up.",
          "Recording: Tennessee is a one-party consent state for recording calls (Tenn. Code Ann. § 39-13-601). Callers from other states may be covered by stricter all-party consent rules, so if calls are recorded, say so at the start of the call.",
          "Outbound calls are different. The FCC ruled in 2024 that AI-generated voices count as \"artificial\" voices under the Telephone Consumer Protection Act, so robocalls with them need the called person's consent. An AI receptionist answers calls; it shouldn't be used to cold-call people.",
          "This is general information, not legal advice. If your business has specific rules about calls (for example in healthcare or finance), check them before you start.",
        ],
      },
      { type: "h2", text: "Is it worth it for your business?" },
      {
        type: "p",
        text: "You can estimate this yourself in ten minutes. Your phone provider's call log usually shows missed calls. Then:",
      },
      {
        type: "ol",
        items: [
          "Count the missed calls in a typical month.",
          "Estimate how many were new customers rather than suppliers, spam or existing customers who'd call back anyway.",
          "Estimate how many of those would have booked if someone had answered. Use your own experience, not an industry average.",
          "Multiply by the value of a typical job.",
        ],
      },
      {
        type: "p",
        text: "That's the most a receptionist could recover, not a prediction. If it's small compared with the running cost and setup, it isn't worth it yet. If you rarely miss calls, the honest answer is that you don't need one.",
      },
      { type: "h2", text: "How a careful setup goes" },
      {
        type: "ol",
        items: [
          "Write down the questions callers ask and the answers you're happy for it to give.",
          "Decide the rules: which calls transfer, when, and to whom.",
          "Make test calls: easy ones, awkward ones, and the emergency you hope never happens.",
          "Start with after-hours calls only, then widen it once you trust it.",
          "Read the call summaries for the first few weeks and adjust the answers.",
        ],
      },
    ],
    sources: [
      { label: "Retell AI: pricing", url: "https://www.retellai.com/pricing" },
      { label: "FCC: AI-generated voices in robocalls (February 2024)", url: "https://www.fcc.gov/document/fcc-makes-ai-generated-voices-robocalls-illegal" },
      { label: "Reporters Committee for Freedom of the Press: Tennessee recording guide", url: "https://www.rcfp.org/reporters-recording-guide/tennessee/" },
    ],
  },
  {
    slug: "ai-tasks-checklist",
    title: "10 everyday tasks you can hand to AI this week",
    metaTitle: "Free Checklist: 10 Everyday Tasks to Hand to AI This Week | Ward Consulting",
    description:
      "A free, printable checklist for small business owners: ten everyday tasks ChatGPT or Claude can help with right now, what to type for each one, what to check before you use the result, and what never to paste in.",
    updated: "2026-12-22",
    readMinutes: 5,
    download: { label: "Download the printable checklist (PDF)", href: "/ai-tasks-checklist.pdf" },
    summary: [
      "You don't need a big AI project to save time. Most owners can hand off a few small writing and organizing tasks this week with ChatGPT or Claude.",
      "For each task below there's something to type and something to check. AI writes the first draft; you decide what goes out.",
      "Use a business plan for business information, and never paste in passwords, card or bank numbers, tax IDs or health information.",
    ],
    body: [
      { type: "h2", text: "Before you start" },
      {
        type: "ul",
        items: [
          "Use a business account, not a personal one, for anything involving customers or your business. OpenAI and Anthropic both say they don't train their models on data from their business plans by default; check the current terms for the plan you choose.",
          "Never paste in passwords, card or bank account numbers, Social Security or tax ID numbers, health information, or anything you've promised to keep confidential.",
          "Read everything before it goes to a customer. AI can sound confident and still get a fact, a price or a date wrong.",
        ],
      },
      { type: "h2", text: "The 10 tasks" },
      { type: "h3", text: "1. Turn a voice memo into a job summary" },
      { type: "p", text: "Try: \"Here's a voice note about a job I just finished. Turn it into a short, friendly update for the customer, plus a list of anything still to do.\" Paste the transcript your phone made." },
      { type: "p", text: "Check: the work described, any measurements, and anything that sounds like a promise." },
      { type: "h3", text: "2. Draft replies to the questions you get every week" },
      { type: "p", text: "Try: \"Here are my answers to the five questions customers ask most. Write a short, friendly reply to this message using only those answers.\" Then paste the customer's message." },
      { type: "p", text: "Check: that it didn't add anything you didn't give it, like prices, hours or guarantees." },
      { type: "h3", text: "3. Write up a quote from rough notes" },
      { type: "p", text: "Try: \"Turn these notes into a clear description of the work for a quote: what's included, what isn't, and how long it should take.\"" },
      { type: "p", text: "Check: every number and the scope. The prices are always yours to set." },
      { type: "h3", text: "4. Follow up on a quote that went quiet" },
      { type: "p", text: "Try: \"Write a short, polite follow-up to a customer I sent a quote to last week. No pressure, just checking if they have questions.\"" },
      { type: "p", text: "Check: the tone sounds like you, and the customer's name and job are right." },
      { type: "h3", text: "5. Summarize a long email thread before you answer" },
      { type: "p", text: "Try: \"Summarize this thread in five bullet points: what's been agreed, what's still open, and what they're waiting on from me.\"" },
      { type: "p", text: "Check: skim the last two emails yourself. Summaries can miss a late change." },
      { type: "h3", text: "6. Turn meeting notes into a to-do list" },
      { type: "p", text: "Try: \"Here are my notes from a meeting. List the decisions, the next steps, and who's doing each one.\"" },
      { type: "p", text: "Check: names and dates. If someone wasn't named in your notes, it may guess." },
      { type: "h3", text: "7. Fix the tone of a tricky message" },
      { type: "p", text: "Try: \"Make this payment reminder polite but firm. Keep it under 80 words.\" Or: \"Make this reply to an unhappy customer calmer and more helpful.\"" },
      { type: "p", text: "Check: it still says what you need it to say. Softer shouldn't mean vaguer." },
      { type: "h3", text: "8. Plan a month of short posts" },
      { type: "p", text: "Try: \"I run a [your business] in [your town]. Suggest eight short, useful posts for this month: seasonal tips, a behind-the-scenes idea and a customer question I could answer.\"" },
      { type: "p", text: "Check: that any tip is accurate for your trade, and that nothing claims results or reviews you don't have." },
      { type: "h3", text: "9. Write down how a job gets done" },
      { type: "p", text: "Try: \"Here's how I explain [a task] to a new hire. Turn it into a simple step-by-step checklist.\"" },
      { type: "p", text: "Check: walk through it once. AI tidies steps up but can't know the shortcut only you use." },
      { type: "h3", text: "10. Make sense of a spreadsheet" },
      { type: "p", text: "Try: \"Here are last month's numbers by week. What changed, and what's worth looking at more closely?\" Remove names and account numbers first." },
      { type: "p", text: "Check: any total it mentions against the sheet itself. AI is good at spotting patterns and less reliable at arithmetic." },
      { type: "h2", text: "Getting better results" },
      {
        type: "ul",
        items: [
          "Tell it who it's writing for and how you talk: \"Write like a friendly local contractor, short sentences, no jargon.\"",
          "Give it the facts. It's much better at shaping your information than inventing its own.",
          "Ask for two or three versions, then pick and edit.",
          "When something works, save the instruction so you can reuse it next week.",
        ],
      },
      {
        type: "note",
        text: "Want these set up for your whole team, with instructions written for your business? That's what our ChatGPT and Claude setup and training covers. The first consultation is free.",
      },
    ],
    sources: [
      { label: "OpenAI Help: data and privacy in ChatGPT Business", url: "https://help.openai.com/en/articles/8798634-managing-data-sharing-and-privacy-in-chatgpt-business" },
      { label: "Anthropic Privacy Center: is my data used for model training?", url: "https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training" },
    ],
  },
];

export function guideBySlug(slug: string) {
  return guides.find((g) => g.slug === slug);
}

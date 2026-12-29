// Educational guides. Rules: every price or rule we cite links to its official source with the date we checked
// it; worked examples show their assumptions; no Ward Consulting prices (every project is quoted after a free
// call); no legal, tax or accounting advice; no results we haven't produced.
// Links inside text: write [words](/path) for a page on this site; the guide page turns it into a link.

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
  description: string; // shown on the guide's card
  metaDescription: string; // search-result snippet, 155 characters or fewer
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
    metaDescription: "What AI really costs a small business: tools, setup work, your team's time and upkeep, with published prices, worked examples and what to ask in a quote.",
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
    metaDescription: "How to pick the first task to hand to AI or automation: list a week of repeated work, score it on five questions, fix the process, then run a small pilot.",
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
          "Home and trade services: covering calls you can't take, replying to new inquiries, following up on quotes, review requests.",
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
        text: "Not sure which task wins? The [AI Opportunity Finder](/ai-opportunity-finder) asks seven questions and suggests one, with how it would work and what it would take. You see the result right away.",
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
    metaDescription: "An honest look at AI phone receptionists for small businesses: what they handle well, what they shouldn't do, running costs and whether one is worth it.",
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
    metaDescription: "A free printable checklist: ten everyday tasks ChatGPT or Claude can help with now, what to type for each, what to check, and what never to paste in.",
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
        text: "Want these set up for your whole team, with instructions written for your business? That's what our [ChatGPT and Claude setup and training](/chatgpt-claude-training) covers. The first consultation is free.",
      },
    ],
    sources: [
      { label: "OpenAI Help: data and privacy in ChatGPT Business", url: "https://help.openai.com/en/articles/8798634-managing-data-sharing-and-privacy-in-chatgpt-business" },
      { label: "Anthropic Privacy Center: is my data used for model training?", url: "https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training" },
    ],
  },
  {
    slug: "chatgpt-vs-claude-small-business",
    title: "ChatGPT vs Claude: which one should a small business use?",
    metaTitle: "ChatGPT vs Claude for a Small Business: Prices, Privacy and How to Choose | Ward Consulting",
    description:
      "A plain-English comparison of ChatGPT and Claude for small business owners: published prices for personal and business plans, how each handles your data, the practical differences, and a simple one-week test to pick the right one.",
    metaDescription: "ChatGPT vs Claude for small business owners: published plan prices, how each handles your data, the practical differences and a one-week test to choose.",
    updated: "2026-12-23",
    readMinutes: 6,
    finderIndustry: "",
    summary: [
      "For most everyday small business work (emails, quotes, summaries, checklists), either ChatGPT or Claude will do the job well. The bigger decision is putting your team on a business plan and using it the same way.",
      "Business plans cost the same: $25 per standard seat per month, or $20 billed annually, for both ChatGPT Business and Claude Team (checked " + CHECKED + ").",
      "One practical difference for very small businesses: Claude Team needs at least two members, while a ChatGPT Business workspace can start with one seat.",
      "The best way to choose is to run the same real task through both for a week, then pick the one your team actually likes using.",
    ],
    body: [
      { type: "h2", text: "What they have in common" },
      {
        type: "p",
        text: "ChatGPT (made by OpenAI) and Claude (made by Anthropic) are both AI assistants you talk to in plain English. Both work on the web, on desktop and on your phone. Both can draft and rewrite writing, summarize long documents, read spreadsheets and PDFs, search the web, and connect to other software, such as Google Workspace and Microsoft 365, where supported. Intuit makes an official QuickBooks Online connection for each of them.",
      },
      {
        type: "p",
        text: "So for the tasks most small businesses start with, the gap between them is smaller than online arguments suggest. Both are good at writing a polite payment reminder or turning job notes into a quote description.",
      },
      { type: "h2", text: "Published prices" },
      {
        type: "table",
        caption: `Published U.S. list prices before tax, checked ${CHECKED}. Prices and plan names change often; check the vendor's page before you buy.`,
        head: ["Plan", "ChatGPT", "Claude"],
        rows: [
          ["Free", "$0", "$0"],
          ["Low-cost personal plan", "Go: $8 per month (may include ads)", "No equivalent"],
          ["Standard personal plan", "Plus: $20 per month", "Pro: $20 per month, or $17 per month billed annually"],
          ["Heavy personal use", "Pro: from $100 per month", "Max: $100 per month; Ultra: $200 per month"],
          ["Business, standard seat", "ChatGPT Business: $25 per user per month, or $20 billed annually", "Claude Team: $25 per member per month, or $20 billed annually"],
          ["Business, premium seat (more usage)", "$125 per month, or $100 billed annually", "$125 per month, or $100 billed annually"],
          ["Business plan size", "1 to 200 seats", "2 to 150 seats"],
        ],
      },
      { type: "h2", text: "Your data: personal plans vs business plans" },
      {
        type: "ul",
        items: [
          "On the free and personal plans of both, your chats can be used to improve the companies' models unless you switch that off in your settings. Both offer that opt-out.",
          "On ChatGPT Business and Claude Team, both companies say they don't train their models on your business data by default. Business plans also give you one bill and let you control who has access, so when someone leaves, their access goes with them.",
          "Whichever you pick, never paste in passwords, card or bank numbers, Social Security or tax ID numbers, or health information.",
        ],
      },
      { type: "h2", text: "The differences that matter for a small business" },
      { type: "h3", text: "Team size" },
      {
        type: "p",
        text: "If you're a one-person business, ChatGPT Business lets you start with a single seat. Claude Team needs at least two, so a solo owner using Claude would usually start on Pro and switch off model training in the privacy settings.",
      },
      { type: "h3", text: "Images" },
      {
        type: "p",
        text: "ChatGPT can create images from a description on all its plans, with limits on the free plan. If you want quick graphics for social posts, that's a point in its favor. Claude's plans focus on writing, documents, slides and spreadsheets rather than image creation.",
      },
      { type: "h3", text: "The software you already use" },
      {
        type: "p",
        text: "Both connect to a long and growing list of business software. Before you choose, check the connection you care about most, whether that's your email, your calendar, your file storage or QuickBooks, and check whether it can only read your information or can also make changes. Some connections are read-only, and some need a business plan.",
      },
      { type: "h3", text: "How it feels to use" },
      {
        type: "p",
        text: "This is the honest tiebreaker. People tend to prefer one tool's writing style over the other's, and a tool your team likes is a tool your team will actually use. You won't know which one your team prefers until they try both on real work.",
      },
      { type: "h2", text: "A simple one-week test" },
      {
        type: "ol",
        items: [
          "Pick one task your team does every week, like replying to the same customer questions or writing up job notes.",
          "Write down the instructions you'd give a new hire for that task: your tone, your usual answers, what never to promise.",
          "Use the free plans of both for a week. Give each the same instructions and the same task, with names and private details removed.",
          "Compare the results: which needed less fixing, which sounded more like you, and which your team reached for without being reminded.",
          "Pick one. Put everyone on the business plan of that tool, save your instructions so the whole team uses them, and skip paying for both unless you have a clear reason.",
        ],
      },
      { type: "h2", text: "Common mistakes" },
      {
        type: "ul",
        items: [
          "Everyone on their own personal account, with company information spread across accounts the business doesn't control.",
          "Each person using a different tool in a different way, so nothing gets shared or improved.",
          "No written instructions, so every chat starts from scratch and the results are uneven.",
          "Trusting numbers, dates or prices in a draft without checking them. Both tools can sound confident and still be wrong.",
        ],
      },
      {
        type: "note",
        text: "We set up both, so we don't need you to pick ours. If you'd like help choosing, setting up the business plan and training your team, the first consultation is free. Ward Consulting isn't affiliated with OpenAI or Anthropic.",
      },
    ],
    sources: [
      { label: "ChatGPT plans and pricing", url: "https://chatgpt.com/pricing" },
      { label: "ChatGPT Business pricing", url: "https://openai.com/business/pricing/" },
      { label: "Claude plans and pricing", url: "https://claude.com/pricing" },
      { label: "Claude Help Center: what is the Team plan?", url: "https://support.claude.com/en/articles/9266767-what-is-the-team-plan" },
      { label: "OpenAI Help: data and privacy in ChatGPT Business", url: "https://help.openai.com/en/articles/8798634-managing-data-sharing-and-privacy-in-chatgpt-business" },
      { label: "Anthropic Privacy Center: is my data used for model training?", url: "https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training" },
    ],
  },
  {
    slug: "connect-claude-to-quickbooks",
    title: "How to connect Claude to QuickBooks Online, step by step",
    metaTitle: "How to Connect Claude to QuickBooks Online (Step by Step) | Ward Consulting",
    description:
      "Step-by-step instructions for connecting Claude to QuickBooks Online with Intuit's official connector: what you need first, the exact clicks, safe permission settings, how to switch from the retiring connector, and what to try first.",
    metaDescription: "Step by step: connect Claude to QuickBooks Online with Intuit's official connector, set safe permissions, and switch from the retiring connector.",
    updated: "2026-12-23",
    readMinutes: 7,
    finderIndustry: "",
    summary: [
      "Intuit makes an official connector called Intuit QuickBooks that links Claude to QuickBooks Online. It's listed in Claude's directory.",
      "Once connected, you can ask about your books in plain English and have Claude draft invoices, estimates and reminders. Intuit's connector shows a preview and asks you to confirm before anything is sent.",
      "If you connected QuickBooks to Claude before, the older connector is retiring and stops working in January 2027. Connect the new one, then disconnect the old one.",
      "Set it up with care: use a business plan, have Claude ask before it changes anything, and keep your bookkeeper in charge of the books.",
    ],
    body: [
      { type: "h2", text: "Before you start" },
      {
        type: "ul",
        items: [
          "A QuickBooks Online subscription. Intuit's AI connections are built for U.S. customers; outside the U.S., check Intuit's site first. This connector is for QuickBooks Online. If you're on QuickBooks Desktop, it won't connect directly.",
          "A QuickBooks login that can see the company you want to connect. Claude can only see and do what your QuickBooks user is allowed to.",
          "A Claude account. Connectors work on every Claude plan, but for business books we recommend Claude Team, which doesn't train on your data by default. On a personal plan, switch off model training in Claude's privacy settings first.",
          "On Claude Team, an owner has to add the connector for the organization before anyone can connect it (step 1).",
          "A word with your bookkeeper or accountant. They should know before anything new can touch the books.",
        ],
      },
      { type: "h2", text: "Step by step" },
      {
        type: "note",
        text: `These steps match Claude on the web and the desktop app as of ${CHECKED}. Menu names change from time to time; if something looks different, Claude's help article on connectors (linked below) has the current path.`,
      },
      { type: "h3", text: "1. On Claude Team: add the connector for your organization" },
      {
        type: "p",
        text: "An owner goes to Organization settings, then Connectors, clicks Browse connectors, finds Intuit QuickBooks and clicks Add to your team. This only makes it available. Each person still connects their own QuickBooks login. On a personal plan, skip this step.",
      },
      { type: "h3", text: "2. Open the connectors list" },
      {
        type: "p",
        text: "In a Claude chat, click the + button in the lower left (or type /), hover over Connectors and choose Manage connectors. Then click the + next to Connectors to browse the directory.",
      },
      { type: "h3", text: "3. Find the right QuickBooks connector" },
      {
        type: "p",
        text: "Search for QuickBooks and choose the one named Intuit QuickBooks, made by Intuit QuickBooks. Skip anything marked [Retiring], and be careful with QuickBooks connectors made by other companies. Accountants who manage clients' books should look at Intuit Accountant Suite instead, which is in beta.",
      },
      { type: "h3", text: "4. Connect and sign in to QuickBooks" },
      {
        type: "p",
        text: "Click Connect, sign in with your Intuit account, choose the QuickBooks company you want Claude to use and approve access. You'll come back to Claude when it's done.",
      },
      { type: "h3", text: "5. Turn it on in a chat" },
      {
        type: "p",
        text: "Start a new chat, click + again, hover over Connectors and make sure Intuit QuickBooks is switched on. Claude will now use it when your question is about your books.",
      },
      { type: "h3", text: "6. Ask a read-only question first" },
      {
        type: "p",
        text: "Try: \"Show me our accounts receivable aging summary.\" Then open the same report in QuickBooks and check that the totals match. Start with questions like this before you let Claude draft or send anything.",
      },
      { type: "h3", text: "7. Decide what Claude can do without asking" },
      {
        type: "p",
        text: "The connector can do far more than read reports. It can create and send invoices, record bills and payments, categorize bank transactions and add journal entries. On Claude Team, an owner can set each of these under Organization settings, then Connectors, on the connector's Tools tab, to Always allow, Always ask or Blocked. On any plan, you can have Claude ask before using a tool.",
      },
      {
        type: "ul",
        items: [
          "Reading reports and looking up customers: fine to allow.",
          "Anything that creates, sends, changes or deletes: set to Always ask.",
          "Anything you aren't ready to use yet, such as payroll changes, bank feed changes or journal entries: block it until your bookkeeper agrees.",
        ],
      },
      { type: "h2", text: "Moving over from the old QuickBooks connector" },
      {
        type: "p",
        text: "Intuit is retiring its earlier connector, now shown as [Retiring] Intuit QuickBooks. It was removed from Claude's directory on December 22, 2026 and stops working in January 2027. To switch, connect the new Intuit QuickBooks connector using the steps above, move over any saved instructions or scheduled tasks that used the old one, then disconnect the old one from your connectors list. Disconnecting doesn't delete anything in QuickBooks.",
      },
      { type: "h2", text: "What to try first" },
      { type: "h3", text: "Questions" },
      {
        type: "ul",
        items: [
          "\"Who owes us money, and how overdue is each one?\"",
          "\"How did this month compare to last month?\"",
          "\"Which bills are due in the next two weeks?\"",
          "\"Which customers brought in the most revenue this year?\"",
        ],
      },
      { type: "h3", text: "Drafts for you to check" },
      {
        type: "ul",
        items: [
          "Paste a customer's email and ask for a matching estimate or invoice draft.",
          "Ask for friendly reminders on invoices more than 30 days overdue, with the tone matched to how late each one is.",
          "Ask for a short weekly summary of money in, money out and what's coming due.",
        ],
      },
      { type: "h2", text: "What it doesn't replace" },
      {
        type: "ul",
        items: [
          "Your bookkeeper or accountant. Claude explains what's in your books; it doesn't give accounting or tax advice.",
          "Checking the numbers. For the first few weeks, compare anything important against the report in QuickBooks.",
          "Your judgment on anything going to a customer. Read every invoice and reminder before you confirm it.",
        ],
      },
      { type: "h2", text: "If something goes wrong" },
      {
        type: "ul",
        items: [
          "Wrong company showing up: disconnect the connector, connect again and choose the right company when you sign in.",
          "On Claude Team and you can't find the connector: an owner needs to add it first. You can ask for it with the Request button on the connector's page.",
          "The sign-in window doesn't open: allow pop-ups for claude.ai in your browser and try again.",
        ],
      },
      {
        type: "p",
        text: "Use ChatGPT instead? Intuit also offers an official QuickBooks plugin in ChatGPT for U.S. QuickBooks Online customers, and the same cautions apply.",
      },
      {
        type: "note",
        text: "Want it set up safely for your team, with permissions your bookkeeper is comfortable with and instructions written around how you work? That's part of our AI for QuickBooks setup, and the first consultation is free. Ward Consulting isn't affiliated with Intuit or Anthropic.",
      },
    ],
    sources: [
      { label: "Claude directory: Intuit QuickBooks", url: "https://claude.com/marketplace/plugins/intuit-quickbooks-labs" },
      { label: "Claude directory: [Retiring] Intuit QuickBooks", url: "https://claude.com/marketplace/plugins/quickbooks" },
      { label: "Claude Help Center: use connectors to extend Claude's capabilities", url: "https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities" },
      { label: "Intuit: connect QuickBooks Online to ChatGPT", url: "https://quickbooks.intuit.com/learn-support/en-us/help-article/mobile-and-apps/connect-quickbooks-online-chatgpt/L0RDe9RPd_US_en_US" },
      { label: "Anthropic Privacy Center: is my data used for model training?", url: "https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training" },
    ],
  },
  {
    slug: "is-it-safe-to-use-chatgpt-claude-business",
    title: "Is it safe to put business information in ChatGPT or Claude?",
    metaTitle: "Is It Safe to Put Business Information in ChatGPT or Claude? | Ward Consulting",
    description:
      "A plain-English answer for small business owners: what ChatGPT and Claude do with what you type, which plans keep your data out of model training, the settings to check today, and a simple rule for what never to paste in.",
    metaDescription: "What ChatGPT and Claude do with what you type, which plans keep your data out of model training, settings to check today, and what never to paste in.",
    updated: "2026-12-24",
    readMinutes: 6,
    finderIndustry: "",
    summary: [
      "For most everyday business work, yes, as long as you use the right plan and settings. The real risks are personal accounts with training switched on, pasting in things that should never go into any online tool, and connecting software with more access than it needs.",
      "On the business plans, ChatGPT Business and Claude Team, both companies say they don't use your data to train their models by default.",
      "On personal plans, ChatGPT shares your chats for training unless you switch it off, and Claude uses your chats for training only if you allow it. Both can be changed in settings in under a minute.",
      "Some things never belong in any AI chat: passwords, card and bank numbers, Social Security and tax ID numbers, health information, and anything you've promised to keep confidential.",
    ],
    body: [
      { type: "h2", text: "What happens to what you type" },
      {
        type: "p",
        text: "When you use ChatGPT or Claude, your chats are stored on the company's servers so you can scroll back through your history. The two questions that matter are whether your chats can be used to train future versions of the AI, and how long they're kept. The answers depend on your plan:",
      },
      {
        type: "table",
        caption: `From each company's help and privacy pages, checked ${CHECKED}. Policies change; check the current terms for the plan you use.`,
        head: ["Plan", "Used to train the AI?", "Worth knowing"],
        rows: [
          ["ChatGPT Free, Plus or Pro (personal)", "Yes, unless you turn off \"Improve the model for everyone\" in Settings, then Data controls", "Temporary chats aren't used for training and may be kept for up to 30 days for safety."],
          ["ChatGPT Business", "No, unless the workspace owner opts in", "Each person's chats are private to them unless they share a link inside the workspace."],
          ["Claude Free, Pro or Max (personal)", "Only if you allow it in Claude's privacy settings", "If you allow it, chats may be kept in de-identified form for up to 5 years. Deleted chats leave Anthropic's systems within 30 days. Incognito chats are never used for training."],
          ["Claude Team", "No, by default", "Giving a thumbs up or down sends the whole conversation to Anthropic, where it's kept for up to 5 years and may be used for training. Owners can switch that button off."],
        ],
      },
      {
        type: "p",
        text: "Both business plans give you central control over who has access, and OpenAI says ChatGPT Business data is encrypted in transit and at rest. The access part matters more than it sounds: when someone leaves, you can remove their access, and the company's chats don't leave with them on a personal account.",
      },
      { type: "h2", text: "A simple rule for your team: green, yellow, red" },
      { type: "h3", text: "Green: fine on a business plan" },
      {
        type: "ul",
        items: [
          "Drafting emails, quotes and job descriptions from your own notes",
          "Writing up your procedures and checklists",
          "Marketing posts, website copy and replies to common questions",
          "Summarizing public information, like a supplier's product sheet",
        ],
      },
      { type: "h3", text: "Yellow: fine on a business plan, but only include what's needed" },
      {
        type: "ul",
        items: [
          "Customer names and job details: use first names or initials when the full details don't matter",
          "Your own numbers, like sales by month: leave out account numbers and anything that identifies a person",
          "Contracts and long documents: check that you're allowed to share them under the agreement first",
        ],
      },
      { type: "h3", text: "Red: never paste into any AI chat" },
      {
        type: "ul",
        items: [
          "Passwords, logins and security codes",
          "Card numbers, bank account and routing numbers",
          "Social Security numbers, tax ID numbers and copies of IDs",
          "Health information",
          "Anything you've promised under a contract or NDA to keep confidential",
        ],
      },
      { type: "h2", text: "Six settings to check today" },
      {
        type: "ol",
        items: [
          "Put company work on a business plan. ChatGPT Business can start with one seat; Claude Team needs at least two.",
          "If you use a personal account for anything work-related, switch off training. In ChatGPT: Settings, Data controls, then turn off \"Improve the model for everyone\". In Claude: Settings, Privacy, then turn off \"Help improve our AI models\".",
          "For a one-off question you'd rather not keep, use a temporary chat in ChatGPT or an incognito chat in Claude.",
          "Think before you give a thumbs up or down on a chat that includes customer details. On Claude, that sends the whole conversation to Anthropic, even on a business plan. Claude Team owners can turn the button off under Organization settings, then Data and Privacy.",
          "Give connected apps the least access that works. A connection to your email, files or QuickBooks can see whatever your login can see. Have the AI ask before it changes or sends anything, and disconnect what you don't use.",
          "Protect the AI account like your email account: a strong sign-in, and remove people's access the day they leave.",
        ],
      },
      { type: "h2", text: "Risks no setting can fix" },
      {
        type: "ul",
        items: [
          "Wrong answers. AI can sound confident and still get a number, date or price wrong. Check anything that matters before you act on it.",
          "Sending without reading. Every customer-facing message should be read by a person before it goes out.",
          "Staff quietly using their own accounts. If people find AI useful, they'll use it either way. Giving them an approved tool and a few clear rules is safer than a ban nobody follows.",
        ],
      },
      { type: "h2", text: "A one-page AI policy you can copy" },
      {
        type: "ol",
        items: [
          "We use [ChatGPT Business / Claude Team] for company work, never personal accounts.",
          "Never paste in passwords, card or bank numbers, Social Security or tax ID numbers, or health information.",
          "Use first names or initials for customers unless the full details are needed.",
          "A person reads everything before it goes to a customer.",
          "Check every number, date and price against the source.",
          "Ask [name] before connecting the AI to any other app.",
        ],
      },
      {
        type: "p",
        text: "If you work in healthcare or handle patient information, HIPAA has its own requirements. Talk to the vendor about their HIPAA options and to your compliance advisor before using any AI tool with patient data.",
      },
      {
        type: "note",
        text: "This guide is general information, not legal advice. If you'd like help choosing a plan, setting it up safely and writing simple rules for your team, that's part of our [ChatGPT and Claude setup and training](/chatgpt-claude-training), and the first consultation is free. Ward Consulting isn't affiliated with OpenAI or Anthropic.",
      },
    ],
    sources: [
      { label: "OpenAI Help: data controls in ChatGPT", url: "https://help.openai.com/en/articles/7730893-data-controls-faq" },
      { label: "OpenAI Help: data and privacy in ChatGPT Business", url: "https://help.openai.com/en/articles/8798634-managing-data-sharing-and-privacy-in-chatgpt-business" },
      { label: "Anthropic Privacy Center: is my data used for model training? (personal plans)", url: "https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training" },
      { label: "Anthropic Privacy Center: how do I change my model improvement settings?", url: "https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings" },
      { label: "Anthropic Privacy Center: how long do you store my data? (personal plans)", url: "https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data" },
      { label: "Anthropic Privacy Center: is my data used for model training? (business plans)", url: "https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training" },
      { label: "Claude Help Center: use connectors to extend Claude's capabilities", url: "https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities" },
    ],
  },
  {
    slug: "chatgpt-quotes-and-estimates",
    title: "How to use ChatGPT to write quotes and estimates",
    metaTitle: "How to Use ChatGPT to Write Quotes and Estimates | Ward Consulting",
    description:
      "A step-by-step way for small businesses to turn job notes into clear, professional quotes with ChatGPT or Claude: what to set up once, a prompt you can copy, and the checks to make before anything goes to a customer.",
    metaDescription: "Turn job notes into clear, professional quotes with ChatGPT or Claude: what to set up once, a prompt you can copy, and the checks before anything goes out.",
    updated: "2026-12-24",
    readMinutes: 7,
    finderIndustry: "",
    summary: [
      "AI is good at turning rough job notes into a clear, professional quote: the scope, what's included and what isn't, the timeline and your terms. It is not where your prices come from. You supply the numbers.",
      "Set it up once with a few of your best past quotes, your price list and your standard terms. After that, each quote starts from a couple of minutes of notes instead of a blank page.",
      "Read every quote before it goes out. Check the numbers against your price list, check the math, and remove anything the AI added that you didn't say, like a warranty or a promise about timing.",
      "Use a business plan or turn off model training on a personal account, and leave out anything sensitive, such as card numbers. A customer's name and the job address are usually all a quote needs.",
    ],
    body: [
      { type: "h2", text: "What AI does well, and what it doesn't" },
      {
        type: "ul",
        items: [
          "Does well: turning shorthand notes or a voice memo into clear sentences, organizing the quote into sections, keeping your wording and terms consistent, and listing the questions you still need to ask the customer.",
          "Does well: drafting the cover message, and a polite follow-up a few days later.",
          "Doesn't do: decide your prices, measure the job, or know what you agreed with the customer on site. If it isn't in your notes, it shouldn't be in the quote.",
          "Can get wrong: arithmetic, and details it fills in on its own. It sometimes adds things that sound reasonable but that you never said. That's why every quote gets a read-through.",
        ],
      },
      { type: "h2", text: "Before you start: gather three things" },
      {
        type: "ol",
        items: [
          "Two or three of your best past quotes, with customer names and addresses removed. These teach the AI your format and tone.",
          "Your price list or rates: labor rates, common line items, materials markup, trip or minimum charges. Whatever you normally use.",
          "Your standard terms: how long a quote is valid, payment terms, deposits, what's excluded, and any warranty you actually offer. Use the terms you already have. If you're writing new ones, have them reviewed by your attorney.",
        ],
      },
      { type: "h2", text: "Set it up once: a quotes project" },
      {
        type: "p",
        text: `Both ChatGPT and Claude let you create a project: a workspace that keeps your files and instructions, so you don't have to paste them in every time. ChatGPT says Projects are available on all its plans, including free ones. Claude offers Projects on every plan, with free accounts limited to five (both checked ${CHECKED}). For business work, use a business plan, or at least switch off model training on a personal account. Our guide on [whether it's safe to put business information in ChatGPT or Claude](/guides/is-it-safe-to-use-chatgpt-claude-business) covers the settings.`,
      },
      {
        type: "ol",
        items: [
          "Create a project called \"Quotes\".",
          "Upload your past quotes, your price list and your standard terms as files.",
          "Paste instructions like the example below into the project's instructions, and edit them to fit your business.",
          "Test it on a job you've already quoted, and compare the draft with what you actually sent.",
        ],
      },
      { type: "h3", text: "Example project instructions" },
      {
        type: "note",
        text: "You write quotes for [business name], a [trade] business in [city]. Use the format and tone of the example quotes in this project. Use only the prices in the price list file; if an item isn't on the list, write [PRICE NEEDED] instead of guessing. Include: a short summary of the job, the scope in plain language, what's included, what's not included, the timeline if I gave one, the price broken into line items with a total, and our standard terms from the terms file. Don't add warranties, guarantees, dates or promises that aren't in my notes or the terms file. After the quote, list any assumptions you made and any questions I should ask the customer.",
      },
      { type: "h2", text: "Writing a quote, step by step" },
      {
        type: "ol",
        items: [
          "After the visit, write or dictate your notes: what the customer wants, measurements, materials, anything unusual, and anything you promised. Most phones can turn a voice memo into text.",
          "Open your Quotes project and paste the notes, with a line like: \"Write a quote for this job for [customer name].\"",
          "Read the assumptions and questions it lists at the end. Answer them, or fix your notes and ask it to update the quote.",
          "Check the quote against the list in the next section.",
          "Copy it into your quoting or invoicing software, or your usual template, and send it the way you normally do.",
        ],
      },
      { type: "h3", text: "What the notes and the draft look like" },
      {
        type: "table",
        caption: "An illustrative example with made-up details. Prices come from your own price list.",
        head: ["Your notes", "What the draft turns it into"],
        rows: [
          ["\"Repaint 2 bedrooms + hall, walls only, customer picks color, move furniture to center, 2 days\"", "A job summary, a scope section listing the three rooms and \"walls only\", and an exclusions line for ceilings, trim and doors"],
          ["\"Patch 4-5 nail holes, one water stain in bedroom 2\"", "A prep line item, plus a question: \"Has the cause of the water stain been fixed? Painting over an active leak isn't covered.\""],
          ["\"Deposit like usual\"", "Your deposit and payment wording, copied from your terms file"],
        ],
      },
      { type: "h2", text: "Check these before you send" },
      {
        type: "ul",
        items: [
          "Every price matches your price list, and nothing says [PRICE NEEDED].",
          "The math: line items add up to the total, and any tax is handled the way you normally handle it.",
          "The scope matches what you'll actually do, and the exclusions are right.",
          "The customer's name, address and job details are correct.",
          "Nothing was added that you didn't say: no warranty, guarantee, start date or extra work that isn't in your notes or terms.",
          "It sounds like you. If it's too stiff or too long, tell it to make it shorter and plainer.",
        ],
      },
      { type: "h2", text: "Follow-ups" },
      {
        type: "p",
        text: "A quote that goes quiet isn't always a no. Sometimes the customer just got busy. Ask the same project to draft a short, friendly follow-up message for three days later and another for a week later. You still decide when to send them. If follow-ups take a lot of your week, they're often a good first task to automate. Our guide to [finding your first workflow worth automating](/guides/first-workflow-to-automate) explains how to pick one.",
      },
      { type: "h2", text: "Mistakes to avoid" },
      {
        type: "ul",
        items: [
          "Letting the AI choose prices. If it doesn't have a number from you, it shouldn't make one up. The [PRICE NEEDED] instruction catches this.",
          "Sending without reading. One read-through catches the wrong total, the wrong address and the promise you didn't make.",
          "Using a personal account with model training switched on for customer work.",
          "Pasting in things a quote doesn't need, such as card numbers or a customer's other personal details.",
          "Starting from scratch every time. The project's files and instructions are what make the drafts consistent.",
        ],
      },
      { type: "h2", text: "If your software can help" },
      {
        type: "p",
        text: "Some quoting, field-service and accounting tools now include AI writing features, where your plan includes them. It's worth checking what you already pay for before adding anything. If you use QuickBooks Online, Claude can also connect to it through Intuit's official connector and draft estimates for you to review. Our step-by-step guide to connecting Claude to QuickBooks covers the setup.",
      },
      {
        type: "note",
        text: "If you'd like help setting up a quotes project with your own templates, prices and terms, and training your team to use it, that's part of our ChatGPT and Claude setup, and the first consultation is free. Ward Consulting isn't affiliated with OpenAI, Anthropic or Intuit.",
      },
    ],
    sources: [
      { label: "OpenAI Help: Projects in ChatGPT", url: "https://help.openai.com/en/articles/10169521-projects-in-chatgpt" },
      { label: "Claude Help Center: what are projects?", url: "https://support.claude.com/en/articles/9517075-what-are-projects" },
    ],
  },
  {
    slug: "ai-for-hvac-and-plumbing",
    title: "AI for HVAC and plumbing businesses: where to start",
    metaTitle: "AI for HVAC and Plumbing Businesses: Where to Start | Ward Consulting",
    description:
      "A practical starting point for HVAC and plumbing business owners: the office tasks where AI helps most, what to keep in human hands, the AI features your job software may already have, and a simple two-week plan.",
    metaDescription: "Where HVAC and plumbing owners should start with AI: the office tasks it helps most, what stays with people, and the AI your job software may already have.",
    updated: "2026-12-24",
    readMinutes: 7,
    finderIndustry: "home-service",
    summary: [
      "Start in the office, not the truck. The quickest wins are the writing and admin around each job: quotes, job summaries, customer messages, maintenance reminders and review replies.",
      "Check the software you already pay for first. Job software such as Housecall Pro, Jobber and ServiceTitan now includes AI features, depending on your plan.",
      "Keep people in charge of diagnosis, safety, pricing and anything you promise a customer. AI drafts; you decide.",
      "Pick one task, try it for two weeks, and write down the time it takes before and after. Keep it if it helps, and drop it if it doesn't.",
    ],
    body: [
      { type: "h2", text: "Five places AI helps most in a trade business" },
      {
        type: "ol",
        items: [
          "Job notes into clear summaries. A tech's shorthand (\"replaced cap, cleaned coil, 410A ok\") becomes a customer-friendly summary for the invoice or a follow-up email.",
          "Quotes and estimates. Your notes become a clear, consistent quote using your prices and terms. Our guide on [using ChatGPT to write quotes and estimates](/guides/chatgpt-quotes-and-estimates) walks through it.",
          "Customer messages. Appointment confirmations, \"we're on the way\" texts, seasonal tune-up reminders and maintenance plan renewals, drafted in your voice.",
          "Reviews. Short, personal replies to Google reviews, and a friendly review request after a job goes well.",
          "Calls, where it fits. AI phone receptionists can answer, take details and book or pass along requests. They suit some businesses better than others. Our guide on [what an AI phone receptionist can actually do](/guides/ai-phone-receptionist) covers the trade-offs.",
        ],
      },
      { type: "h2", text: "What to keep in human hands" },
      {
        type: "ul",
        items: [
          "Diagnosis and repair decisions. AI can't see the equipment, and a confident-sounding wrong answer is worse than none.",
          "Anything about safety. Gas smells, carbon monoxide alarms, flooding and electrical hazards should get your usual emergency instructions, written by you, not improvised by an AI.",
          "Pricing. AI can format your prices; it shouldn't set them.",
          "Code, permit and licensing questions. Check with your local code official or licensing board, not a chatbot.",
          "Promises to customers. Warranties, arrival times and guarantees should only come from you.",
        ],
      },
      { type: "h2", text: "Check the software you already pay for" },
      {
        type: "p",
        text: "If you run your jobs in field-service software, look at its AI features before adding a separate tool. What's included depends on your plan, and some features are paid add-ons. A few examples from the vendors' own pages:",
      },
      {
        type: "table",
        caption: `From each vendor's website, checked ${CHECKED}. Features and plans change, so confirm what your plan includes. We haven't tested every feature, and Ward Consulting isn't affiliated with these companies.`,
        head: ["Software", "AI features the vendor describes"],
        rows: [
          ["Housecall Pro", "An \"AI Team\" built into the account (Analyst, Coach, Marketing and Help AI are included), plus CSR AI, an optional add-on that answers calls around the clock"],
          ["Jobber", "Receptionist, which answers calls and texts, books visits, takes requests and passes things to you when needed"],
          ["ServiceTitan", "Titan Intelligence, a set of AI features across the platform, including an AI assistant called Atlas"],
        ],
      },
      {
        type: "p",
        text: "If your software doesn't cover a task, a business plan for ChatGPT or Claude usually can, using copy and paste to start. Our [ChatGPT vs Claude guide](/guides/chatgpt-vs-claude-small-business) compares the two for small businesses.",
      },
      { type: "h2", text: "A two-week starter plan" },
      {
        type: "ol",
        items: [
          "Day 1: pick one task from the list above that eats time every week. Write down roughly how long it takes now.",
          "Day 1: set it up. Turn on the feature in your job software, or create a project in ChatGPT or Claude with a few real examples (names removed) and simple instructions.",
          "Days 2 to 10: use it on every job where the task comes up. A person reads everything before a customer sees it.",
          "Day 14: compare the time it takes now with your starting number, and note what you had to fix. Keep it, adjust the instructions, or drop it.",
        ],
      },
      { type: "h3", text: "Example: a seasonal tune-up reminder" },
      {
        type: "note",
        text: "Prompt to try: \"Write a short, friendly text message reminding our maintenance customers that it's time to schedule their spring AC tune-up. Mention that booking early gets them a better choice of times. Keep it under 300 characters, sign it [business name], and include a placeholder for our booking link. Don't mention any price or discount.\" Then check it, add your real link, and send it the way you normally text customers, following your usual opt-in and opt-out rules.",
      },
      { type: "h2", text: "More prompts to try" },
      {
        type: "ul",
        items: [
          "\"Turn these technician notes into a short summary a homeowner will understand. Explain what we found and what we did, with no jargon. Don't add recommendations that aren't in the notes.\"",
          "\"Write a warm two-sentence reply to this Google review. Thank them by first name and mention the job they described. No discounts or promises.\"",
          "\"Draft a follow-up email for a customer who got a quote for a water heater replacement a week ago and hasn't replied. Friendly, short, no pressure.\"",
          "\"Here are our five most common customer questions and our answers. Turn them into short, consistent replies the office can copy and paste.\"",
        ],
      },
      { type: "h2", text: "Common mistakes" },
      {
        type: "ul",
        items: [
          "Trying to automate everything at once. One task that works beats five half-finished ones.",
          "Letting AI messages go straight to customers before you trust them.",
          "Buying a new tool before checking what your job software already includes.",
          "Using personal accounts for customer information. Use a business plan, or switch off model training. Our guide on [whether it's safe to put business information in ChatGPT or Claude](/guides/is-it-safe-to-use-chatgpt-claude-business) shows how.",
        ],
      },
      {
        type: "note",
        text: "For the bigger picture, including what each idea won't do, see [AI for home service businesses](/ai-for-home-service-businesses). If you'd like help picking the right first task, switching on what your job software already does, or setting up ChatGPT or Claude for your office, the first consultation is free. We don't do the trade work, and we can't promise a particular result. Ward Consulting isn't affiliated with Housecall Pro, Jobber, ServiceTitan, OpenAI or Anthropic.",
      },
    ],
    sources: [
      { label: "Housecall Pro Help: AI Team overview", url: "https://help.housecallpro.com/en/articles/9311875-ai-team-overview" },
      { label: "Jobber: AI Receptionist", url: "https://www.getjobber.com/features/ai-receptionist/" },
      { label: "ServiceTitan: introducing Titan Intelligence", url: "https://www.servicetitan.com/blog/titan-intelligence" },
      { label: "ServiceTitan: Pantheon 2025 keynote (Atlas)", url: "https://www.servicetitan.com/press/servicetitan-introducing-the-next-evolution-of-ai-at-pantheon-2025-keynote" },
    ],
  },
];

export function guideBySlug(slug: string) {
  return guides.find((g) => g.slug === slug);
}

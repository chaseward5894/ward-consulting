// AI Opportunity Finder: the questions and the rules that turn answers into one
// recommendation. Deterministic on purpose: the same answers always give the same
// result, nothing is sent to an AI service, and every number shown comes from the
// visitor's own answers plus an assumption we state next to it.
//
// No imports, so the tests (tests/finder.test.mjs) can run it with plain Node.
// The server recomputes the result from the answer ids; it never trusts result
// text sent by a browser.

export type Option = { id: string; label: string; hint?: string };

export type Answers = {
  industry: string;
  size: string;
  task: string;
  hours: string;
  software: string[];
  obstacle: string;
  timeline: string; // optional, "" when skipped
};

export const emptyAnswers: Answers = { industry: "", size: "", task: "", hours: "", software: [], obstacle: "", timeline: "" };

/* ------------------------------------------------------------------ questions */

export const industries: Option[] = [
  { id: "home-service", label: "Home or trade services", hint: "HVAC, plumbing, electrical, roofing, landscaping, cleaning, pest control" },
  { id: "professional-office", label: "Professional office", hint: "Accounting, bookkeeping, insurance agency, real estate, property management, consulting" },
  { id: "appointments", label: "Appointment-based business", hint: "Health, wellness, beauty, fitness, tutoring" },
  { id: "retail-food", label: "Retail, restaurant or food service" },
  { id: "other", label: "Something else" },
];

export const sizes: Option[] = [
  { id: "solo", label: "Just me" },
  { id: "2-5", label: "2 to 5 people" },
  { id: "6-15", label: "6 to 15 people" },
  { id: "16-50", label: "16 to 50 people" },
  { id: "50+", label: "More than 50" },
];

// Every task an industry can pick. Labels are written the way an owner would say it.
const taskLabels: Record<string, string> = {
  calls: "Answering the phone, including after hours and during jobs",
  "lead-response": "Getting back to new inquiries quickly",
  "quote-followup": "Following up on quotes and estimates",
  scheduling: "Scheduling, confirmations and reminders",
  "data-entry": "Typing the same information into more than one system",
  invoicing: "Invoices, work orders and paperwork",
  inbox: "Keeping up with email and client questions",
  documents: "Writing letters, proposals and routine documents",
  "meeting-notes": "Meeting notes, call notes and follow-up tasks",
  reports: "Pulling numbers together for reports",
  intake: "New client intake and onboarding paperwork",
  reviews: "Asking happy customers for reviews",
  content: "Social posts, newsletters and marketing writing",
  "customer-questions": "Answering the same customer questions over and over",
};

const tasksByIndustry: Record<string, string[]> = {
  "home-service": ["calls", "lead-response", "quote-followup", "scheduling", "invoicing", "reviews", "content"],
  "professional-office": ["inbox", "data-entry", "documents", "meeting-notes", "reports", "intake", "calls"],
  appointments: ["calls", "scheduling", "intake", "customer-questions", "reviews", "content"],
  "retail-food": ["customer-questions", "content", "reports", "reviews", "calls", "data-entry"],
  other: ["inbox", "calls", "lead-response", "data-entry", "documents", "reports", "content", "customer-questions"],
};

export function tasksFor(industry: string): Option[] {
  return (tasksByIndustry[industry] || tasksByIndustry.other).map((id) => ({ id, label: taskLabels[id] }));
}

export const hoursOptions: Option[] = [
  { id: "under-2", label: "Less than 2 hours a week" },
  { id: "2-5", label: "2 to 5 hours a week" },
  { id: "5-10", label: "5 to 10 hours a week" },
  { id: "10-20", label: "10 to 20 hours a week" },
  { id: "20+", label: "More than 20 hours a week" },
  { id: "unsure", label: "Not sure" },
];

// The task decides whether this question is about time or about calls
export const callOptions: Option[] = [
  { id: "calls-rare", label: "Rarely or never" },
  { id: "calls-few", label: "A few times a week" },
  { id: "calls-daily", label: "Once or twice most days" },
  { id: "calls-many", label: "Several times every day" },
  { id: "unsure", label: "Not sure" },
];

export const softwareOptions: Option[] = [
  { id: "google", label: "Gmail or Google Workspace" },
  { id: "microsoft", label: "Outlook or Microsoft 365" },
  { id: "quickbooks", label: "QuickBooks" },
  { id: "industry", label: "Software made for my industry", hint: "Job scheduling, practice management, a booking or point-of-sale system" },
  { id: "crm", label: "A CRM" },
  { id: "spreadsheets", label: "Spreadsheets" },
  { id: "paper", label: "Paper, texts and phone calls" },
  { id: "ai", label: "ChatGPT, Claude or another AI tool" },
];

export const obstacles: Option[] = [
  { id: "where-to-start", label: "I don't know where to start" },
  { id: "inconsistent", label: "We've tried AI, but the results aren't reliable" },
  { id: "no-time", label: "No one has time to set it up" },
  { id: "trust", label: "Worried about accuracy or privacy" },
  { id: "disconnected", label: "Our software doesn't talk to each other" },
  { id: "adoption", label: "Getting the team to actually use it" },
];

export const timelines: Option[] = [
  { id: "now", label: "This month" },
  { id: "soon", label: "In the next 1 to 3 months" },
  { id: "exploring", label: "Just exploring" },
];

export type QuestionId = keyof Answers;

/** The questions in order. The time question is worded for calls when the task is the phone. */
export function questionText(id: QuestionId, a: Answers): { title: string; help?: string } {
  switch (id) {
    case "industry": return { title: "What kind of business do you run?" };
    case "size": return { title: "How many people work in the business, including you?" };
    case "task": return { title: "Which of these takes the most time or causes the most frustration?", help: "Pick the one you'd fix first." };
    case "hours":
      return a.task === "calls"
        ? { title: "How often can't you get to the phone?", help: "Think of a typical week: calls during a job, after hours or on weekends. A rough guess is fine." }
        : { title: "About how much time does that take each week, across everyone?", help: "A rough guess is fine." };
    case "software": return { title: "What do you use to run the business today?", help: "Pick all that apply." };
    case "obstacle": return { title: "What has stopped you from fixing it so far?" };
    case "timeline": return { title: "When would you like this fixed?", help: "Optional." };
  }
}

export const questionOrder: QuestionId[] = ["industry", "size", "task", "hours", "software", "obstacle", "timeline"];

export function optionsFor(id: QuestionId, a: Answers): Option[] {
  switch (id) {
    case "industry": return industries;
    case "size": return sizes;
    case "task": return tasksFor(a.industry);
    case "hours": return a.task === "calls" ? callOptions : hoursOptions;
    case "software": return softwareOptions;
    case "obstacle": return obstacles;
    case "timeline": return timelines;
  }
}

/** Checks every answer against the options it could have had. Returns the first problem, or "". */
export function validateAnswers(a: Answers): string {
  for (const q of questionOrder) {
    const allowed = optionsFor(q, a).map((o) => o.id);
    if (q === "software") {
      if (!Array.isArray(a.software) || a.software.length > softwareOptions.length) return "software";
      if (a.software.some((s) => !allowed.includes(s)) || new Set(a.software).size !== a.software.length) return "software";
      continue;
    }
    const v = a[q] as string;
    if (q === "timeline" && v === "") continue;
    if (!allowed.includes(v)) return q;
  }
  return "";
}

/* ------------------------------------------------------------------- results */

export type Complexity = "Low" | "Moderate" | "Higher";

export type Recommendation = {
  problem: string;
  opportunityTitle: string;
  howItWorks: string[];
  tools: string[];
  humanReview: string[];
  complexity: Complexity;
  complexityWhy: string;
  estimate: { text: string; assumptions: string[] } | null;
  concern: string; // answers the obstacle they picked
  service: { name: string; id: string; href: string };
  firstStep: string;
  // Short plain-text lines for the owner alert and CRM
  summary: string;
};

type Play = {
  title: string;
  how: string[];
  review: string[];
  base: 0 | 1 | 2; // 0 low, 1 moderate, 2 higher
  service: "quick-start" | "receptionist" | "customer" | "process";
  // Share of the weekly time a working setup typically takes off someone's plate.
  // A planning assumption shown to the visitor, never a promise. null = no hours estimate.
  share: [number, number] | null;
};

const plays: Record<string, Play> = {
  calls: {
    title: "An AI phone receptionist for the calls you can't take",
    how: [
      "Calls you can't get to, or every call after hours, forward to an AI receptionist set up in your business's own account.",
      "It answers with your business name, tells callers it's an AI assistant, and handles common questions using answers you approve.",
      "It takes the caller's name, number and what they need, then texts or emails you a short summary.",
      "Urgent calls, or callers who ask for a person, transfer to you or your team.",
    ],
    review: [
      "The answers it gives, approved by you before it takes a real call",
      "Anything involving prices, emergencies or a promise to the customer",
      "Call summaries, so you decide who to call back first",
    ],
    base: 1,
    service: "receptionist",
    share: null,
  },
  // Picked the phone, but says they rarely can't get to it: an honest "not yet"
  "calls-rare": {
    title: "A phone receptionist probably isn't worth it yet",
    how: [
      "Keep answering the phone the way you do now. If you rarely can't get to it, a receptionist would cost more than it saves.",
      "If that changes, your phone provider's call log shows how many calls went to voicemail. That's the number to check first.",
      "In the meantime, AI can help with the work around the calls: replies to messages, quotes and follow-ups, and the paperwork after the job.",
    ],
    review: ["Anything AI drafts for you, before it goes to a customer"],
    base: 0,
    service: "quick-start",
    share: null,
  },
  "lead-response": {
    title: "Instant replies and tracking for every new inquiry",
    how: [
      "Every web form, email or Facebook inquiry lands in one tracker automatically.",
      "The customer gets an instant, friendly confirmation from your business email.",
      "You get an alert with the details, and an AI-drafted first reply ready to edit and send.",
      "A reminder goes out if an inquiry hasn't been answered by the end of the day.",
    ],
    review: ["The AI-drafted reply, before it goes to the customer", "Which inquiries are worth quoting"],
    base: 1,
    service: "customer",
    share: [0.3, 0.6],
  },
  "quote-followup": {
    title: "Automatic follow-up on quotes that go quiet",
    how: [
      "Each quote you send is logged with the customer's details and the date.",
      "If there's no answer after a few days, a polite follow-up goes out in your words, or lands in your inbox ready to send.",
      "AI can draft quote write-ups from your notes, so they go out the same day.",
      "You see which quotes are open, won or lost in one place.",
    ],
    review: ["Prices and scope on every quote", "The follow-up wording, set once and checked by you", "Any reply from the customer"],
    base: 1,
    service: "customer",
    share: [0.3, 0.5],
  },
  scheduling: {
    title: "Online booking with automatic confirmations and reminders",
    how: [
      "Customers pick a time from a booking page tied to your calendar, instead of trading calls and texts.",
      "Confirmations and reminders go out automatically, which tends to cut no-shows.",
      "Changes and cancellations update your calendar without retyping.",
      "If your industry software already does booking, we switch on and set up what it has before adding anything.",
    ],
    review: ["Your availability rules", "Unusual requests and rescheduling exceptions"],
    base: 0,
    service: "customer",
    share: [0.3, 0.6],
  },
  "data-entry": {
    title: "Connect your systems so information is typed in once",
    how: [
      "We map where the same information gets entered twice, for example from email or a form into QuickBooks or a spreadsheet.",
      "Supported integrations move it automatically, and AI can pull details out of documents and emails where that's reliable.",
      "Anything the system can't read clearly is flagged for a person instead of guessed.",
      "You get a short checklist and a log of what moved, so it's easy to trust.",
    ],
    review: ["Anything financial before it's posted", "Records the system flags as unclear", "A spot check each week while it beds in"],
    base: 2,
    service: "process",
    share: [0.4, 0.7],
  },
  invoicing: {
    title: "Faster invoices and less paperwork after the job",
    how: [
      "Job details captured once (from a form, your job software or your notes) become the invoice draft.",
      "AI turns rough notes into a clean job summary or work order write-up.",
      "Supported integrations send the draft to QuickBooks or your invoicing tool.",
      "Unpaid invoices get an automatic, polite reminder.",
    ],
    review: ["Every invoice amount before it's sent", "Job summaries going to customers"],
    base: 1,
    service: "process",
    share: [0.3, 0.6],
  },
  inbox: {
    title: "AI-drafted email replies from approved answers",
    how: [
      "We set up ChatGPT or Claude on a business plan for your team, with instructions written for your business.",
      "We build a library of approved answers to the questions you get most.",
      "AI drafts replies and summarizes long threads; your team edits and sends.",
      "Everyone gets hands-on training on what to use it for, and what never to paste into it.",
    ],
    review: ["Every reply before it's sent", "Anything involving advice, money or a commitment"],
    base: 0,
    service: "quick-start",
    share: [0.2, 0.4],
  },
  documents: {
    title: "Faster first drafts of your routine documents",
    how: [
      "We set up ChatGPT or Claude for your team, with reusable instructions and templates for each document you write often.",
      "Your team gives it the facts; it drafts in your format and tone.",
      "Approved past examples keep the drafts consistent.",
      "We train the team and leave a written guide.",
    ],
    review: ["Every document before it goes out", "Facts, figures and anything with legal, tax or financial weight"],
    base: 0,
    service: "quick-start",
    share: [0.25, 0.5],
  },
  "meeting-notes": {
    title: "Meeting and call summaries with the follow-ups already listed",
    how: [
      "Notes or approved transcripts from meetings and calls go into an AI tool set up for your team.",
      "It produces a short summary, decisions and a follow-up list in your format.",
      "Follow-ups can drop into your task list or CRM where supported.",
      "We set rules for recording consent and what shouldn't be summarized.",
    ],
    review: ["Summaries before they're shared with clients", "Whether a call can be recorded at all"],
    base: 0,
    service: "quick-start",
    share: [0.3, 0.6],
  },
  reports: {
    title: "Reports that build themselves on a schedule",
    how: [
      "We find the numbers you pull together by hand and where they live.",
      "An automation collects them into one sheet or dashboard on a schedule.",
      "AI can add a plain-English summary of what changed.",
      "The finished report lands in your inbox each week or month.",
    ],
    review: ["The numbers, checked against the source the first few times", "Any decision based on the summary"],
    base: 1,
    service: "process",
    share: [0.5, 0.8],
  },
  intake: {
    title: "Online intake that fills in your records for you",
    how: [
      "New clients fill in one online form instead of paper or back-and-forth email.",
      "Their details land in your tracker or system automatically, with a checklist of next steps.",
      "They get an instant confirmation, and reminders for anything still missing.",
      "AI can summarize what they wrote so you're ready for the first meeting.",
    ],
    review: ["Sensitive information, collected only where your tools are approved for it", "Each new client's file before work starts"],
    base: 1,
    service: "customer",
    share: [0.3, 0.6],
  },
  reviews: {
    title: "Review requests sent at the right moment, automatically",
    how: [
      "When a job or visit is marked done, a short thank-you with your Google review link goes out.",
      "It goes from your business, in your words, once per customer.",
      "AI can draft replies to new reviews for you to approve.",
      "You see who was asked and when, so nobody gets asked twice.",
    ],
    review: ["Replies to reviews, especially negative ones", "The request wording, set once"],
    base: 0,
    service: "customer",
    share: [0.5, 0.8],
  },
  content: {
    title: "A repeatable way to draft posts and newsletters",
    how: [
      "We set up an AI tool with your services, tone and examples of posts you like.",
      "Each week it drafts a batch of posts or a newsletter from a few notes.",
      "You edit, approve and schedule them in one sitting.",
      "We train you on prompts that keep it sounding like you.",
    ],
    review: ["Every post before it's published", "Claims about results, prices or offers"],
    base: 0,
    service: "quick-start",
    share: [0.3, 0.5],
  },
  "customer-questions": {
    title: "Approved answers to your most common questions, ready to send",
    how: [
      "We write down the questions customers ask most and the answers you'd give.",
      "AI drafts replies to emails and messages from those approved answers.",
      "If most questions come by phone, an AI receptionist can answer the same ones.",
      "Anything new or unusual goes to a person.",
    ],
    review: ["The approved answers, kept up to date", "Replies to anything outside them"],
    base: 0,
    service: "quick-start",
    share: [0.2, 0.4],
  },
};

const services = {
  "quick-start": { name: "AI Quick Start", id: "ai-quick-start", href: "/?service=ai-quick-start#contact" },
  receptionist: { name: "AI Phone Receptionist Setup", id: "ai-receptionist", href: "/?service=ai-receptionist#contact" },
  customer: { name: "Customer & Sales Automation", id: "customer-automation", href: "/services#customer-automation" },
  process: { name: "Business Process Automation", id: "process-automation", href: "/services#process-automation" },
} as const;

const hoursRange: Record<string, [number, number]> = {
  "under-2": [1, 2],
  "2-5": [2, 5],
  "5-10": [5, 10],
  "10-20": [10, 20],
  "20+": [20, 30],
};

const concerns: Record<string, string> = {
  "where-to-start": "You said you don't know where to start. That's why this starts with one task, not a company-wide AI plan: prove it on something small, then decide what's next.",
  inconsistent: "You said results haven't been reliable. That usually comes from missing instructions and examples, not the tool. Written instructions, approved examples and a review step make the output consistent.",
  "no-time": "You said no one has time to set it up. We do the setup and testing; your part is a short kickoff, answering questions and a training session.",
  trust: "You said you're worried about accuracy or privacy. Use business plans with data controls, keep a person reviewing anything that matters, and decide upfront what information never goes into an AI tool.",
  disconnected: "You said your software doesn't talk to each other. We check which official integrations your plans support before recommending anything, so nothing depends on a fragile workaround.",
  adoption: "You said getting the team to use it is the hard part. Start with a task people dislike, train them on their own work, and leave a one-page guide.",
};

const problemPhrases: Record<string, string> = {
  calls: "You said answering the phone takes the most time. If calls come in while you're on a job or after hours, those are the ones an AI receptionist can cover.",
  "calls-rare": "You said answering the phone takes the most time, but that you can usually get to it. That's good news: you may not need a receptionist at all.",
  "lead-response": "New inquiries wait too long for a reply, which is when customers move on to the next business.",
  "quote-followup": "Quotes go out, then nobody follows up, so work you've already priced slips away.",
  scheduling: "Booking and reminders take back-and-forth calls and texts that eat into the day.",
  "data-entry": "The same information is typed into more than one place, which costs time and invites mistakes.",
  invoicing: "Paperwork and invoices pile up after the work is done, which slows down getting paid.",
  inbox: "Email and client questions take hours that should go to the work itself.",
  documents: "Routine documents are written from scratch each time.",
  "meeting-notes": "Notes and follow-ups from meetings and calls take time to write up, and some get lost.",
  reports: "Reports are pulled together by hand from several places.",
  intake: "New client intake runs on paper or back-and-forth email.",
  reviews: "Happy customers aren't being asked for reviews consistently.",
  content: "Marketing posts and newsletters take time nobody has.",
  "customer-questions": "Your team answers the same customer questions over and over.",
};

function toolsFor(a: Answers, play: Play): string[] {
  const s = new Set(a.software);
  const tools: string[] = [];
  const email = s.has("microsoft") ? "Outlook / Microsoft 365" : s.has("google") ? "Gmail / Google Workspace" : "";
  switch (play.service) {
    case "receptionist":
      tools.push("An AI voice platform in your business's name (chosen during scoping)");
      tools.push("Call forwarding from your current phone number");
      if (s.has("google")) tools.push("Google Calendar, if you want it to book appointments");
      tools.push(email ? `Call summaries by text or ${email}` : "Call summaries by text or email");
      break;
    case "quick-start":
      tools.push(s.has("ai") ? "The AI tool you already use, upgraded to a business plan if needed" : "ChatGPT or Claude on a business plan");
      if (email) tools.push(email);
      if (s.has("microsoft") && !s.has("ai")) tools.push("Microsoft Copilot, if your Microsoft 365 plan includes it");
      break;
    default:
      if (email) tools.push(email);
      if (s.has("quickbooks")) tools.push("QuickBooks Online, through supported integrations");
      if (s.has("industry")) tools.push("Your industry software's built-in features and official integrations, where available");
      if (s.has("crm")) tools.push("Your CRM");
      if (s.has("spreadsheets") || !s.has("crm")) tools.push("A shared tracker (Google Sheets or Excel) if you don't have one");
      tools.push("An automation tool on a free or low-cost plan, only if your software can't do it natively");
      if (["lead-response", "quote-followup", "intake", "invoicing", "data-entry"].includes(a.task)) tools.push("ChatGPT or Claude for drafting and summarizing");
  }
  return tools;
}

function complexityFor(a: Answers, play: Play): { level: Complexity; why: string } {
  let score: number = play.base;
  const why: string[] = [];
  const s = new Set(a.software);
  if (s.has("paper") && a.software.length === 1) { score++; why.push("the work starts on paper, so it needs a digital first step"); }
  if (play.service === "process" && s.has("industry")) { score++; why.push("it depends on what your industry software's integrations allow"); }
  if (a.size === "16-50" || a.size === "50+") { score++; why.push("a larger team needs permissions, a pilot group and training"); }
  if (s.has("ai") && play.service === "quick-start" && score > 0) { score--; why.push("your team already uses AI, which shortens setup"); }
  const level: Complexity = score <= 0 ? "Low" : score === 1 ? "Moderate" : "Higher";
  const base =
    level === "Low" ? "Mostly setup and training with tools you have or can add easily."
      : level === "Moderate" ? "Some setup, testing with real examples and a short training session."
        : "Several systems or people are involved, so it's worth a scoped plan and a pilot first.";
  return { level, why: why.length ? `${base} In your case, ${why.join("; ")}.` : base };
}


function estimateFor(a: Answers, play: Play): Recommendation["estimate"] {
  if (a.task === "calls") {
    if (a.hours === "calls-rare") return null;
    return {
      text: "We don't put a number on this without your real call volume. Your phone provider's call log usually shows how many calls went to voicemail last month: that number, and how many of those callers were new customers, tells us whether a receptionist is worth it.",
      assumptions: [],
    };
  }
  const range = hoursRange[a.hours];
  if (!range || !play.share) return null;
  const rawHigh = range[1] * play.share[1];
  // Whole hours only: round the low end down and the high end to the nearest hour
  const low = Math.floor(range[0] * play.share[0]);
  const high = Math.max(1, Math.round(rawHigh));
  const pct = `${Math.round(play.share[0] * 100)}–${Math.round(play.share[1] * 100)}%`;
  const assumptions = [
    `You told us the task takes ${hoursOptions.find((h) => h.id === a.hours)!.label.toLowerCase()}${a.hours === "20+" ? " (we used 20–30 hours)" : ""}.`,
    `We assumed a working setup takes ${pct} of that off someone's plate. That's a planning assumption for this kind of task, not a measured result for your business.`,
    "Hours only become money if they replace paid time, avoid a hire, or let you take on work you're currently turning away. We'll check which, if any, applies on the call.",
  ];
  if (rawHigh < 1) {
    return {
      text: "Probably under an hour a week. Honestly, that may be too small to be worth automating on its own. If something else on your list takes more time, start there instead.",
      assumptions,
    };
  }
  const amount = low < 1 ? `Up to ${high} ${high === 1 ? "hour" : "hours"}` : `Roughly ${low}–${high} hours`;
  return { text: `${amount} a week back, once it's set up and your team is used to it.`, assumptions };
}

function firstStepFor(a: Answers, svc: (typeof services)[keyof typeof services]): string {
  const when = a.timeline === "now" ? "We can usually start with a short call this week." : a.timeline === "exploring" ? "No pressure: a 15-minute call is a good way to check whether it's worth doing at all." : "";
  return `Book a free 15-minute call. We'll look at this task with you, confirm it's the right first project, and if it makes sense, scope it as ${/^[AEIOU]/.test(svc.name) ? "an" : "a"} ${svc.name} project with an upfront quote.${when ? " " + when : ""}`;
}

export function recommend(a: Answers): Recommendation {
  const key = a.task === "calls" && a.hours === "calls-rare" ? "calls-rare" : a.task;
  const play = plays[key] || plays["customer-questions"];
  const svc = services[play.service];
  const c = complexityFor(a, play);
  const estimate = estimateFor(a, play);
  const industry = industries.find((i) => i.id === a.industry)?.label || "Other";
  const size = sizes.find((s) => s.id === a.size)?.label || "";
  const taskLabel = taskLabels[a.task] || "";
  const summary = [
    `Industry: ${industry}; size: ${size}`,
    `Biggest task: ${taskLabel}`,
    `${a.task === "calls" ? "Can't get to the phone" : "Time"}: ${optionsFor("hours", a).find((o) => o.id === a.hours)?.label || "—"}`,
    `Software: ${a.software.map((id) => softwareOptions.find((o) => o.id === id)?.label).filter(Boolean).join(", ") || "—"}`,
    `Obstacle: ${obstacles.find((o) => o.id === a.obstacle)?.label || "—"}`,
    `Timeline: ${timelines.find((t) => t.id === a.timeline)?.label || "Not given"}`,
    `Recommended: ${play.title} → ${svc.name} (complexity ${c.level})`,
  ].join("\n");
  return {
    problem: problemPhrases[key] || "",
    opportunityTitle: play.title,
    howItWorks: play.how,
    tools: toolsFor(a, play),
    humanReview: play.review,
    complexity: c.level,
    complexityWhy: c.why,
    estimate,
    concern: concerns[a.obstacle] || "",
    service: svc,
    firstStep: firstStepFor(a, svc),
    summary,
  };
}

/** Short labels for the CRM record */
export function answerLabels(a: Answers) {
  return {
    industry: industries.find((i) => i.id === a.industry)?.label || "",
    size: sizes.find((s) => s.id === a.size)?.label || "",
    task: taskLabels[a.task] || "",
    hours: optionsFor("hours", a).find((o) => o.id === a.hours)?.label || "",
    software: a.software.map((id) => softwareOptions.find((o) => o.id === id)?.label || id),
    obstacle: obstacles.find((o) => o.id === a.obstacle)?.label || "",
    timeline: timelines.find((t) => t.id === a.timeline)?.label || "",
  };
}

/** Links like /ai-opportunity-finder?industry=home-service start on the next question */
export const industryFromLink: Record<string, string> = Object.fromEntries(industries.map((i) => [i.id, i.id]));

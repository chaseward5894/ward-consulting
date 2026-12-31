// Single source for service names and descriptions, used by the homepage,
// the /services page and the structured data in app/layout.tsx.

export type Service = {
  id: string;
  name: string;
  outcome: string; // one sentence, homepage
  highlights: string[]; // short list, homepage
  intro: string; // /services page
  details: { title: string; detail: string }[]; // /services page
  schemaDescription: string;
};

export const aiService: Service = {
  id: "ai-consulting",
  name: "AI Consulting & Implementation",
  outcome: "Find where AI saves real time in your business, then put the right tools to work, from AI your team uses every day to automations and AI agents that handle routine follow-through with your approval.",
  highlights: [
    "AI Quick Start: a fixed-scope first project",
    "AI strategy and readiness assessments",
    "Choosing the right AI tools and plans",
    "ChatGPT and Claude setup for your team",
    "Plugins and integrations with your software",
    "Practical AI workflows for everyday tasks",
    "AI agents for routine follow-through, with your approval",
    "Hands-on training for owners and staff",
    "Ongoing guidance as the tools change",
  ],
  intro:
    "AI tools have become genuinely useful for small businesses, but knowing which ones to use, how to set them up and what to trust them with is hard. We start with how your business runs, find the tasks where AI saves real time, and handle the setup and training. Where AI isn't the right fit, we say so.",
  details: [
    {
      title: "AI Quick Start (starter project)",
      detail: "A small, fixed-scope first project for teams already trying ChatGPT or Claude: a review of how your work gets done, the right tool set up for your team, one AI workflow for a task you repeat every week, reusable instructions, a training session and a written handoff. Quoted upfront; bigger integrations are scoped separately.",
    },
    {
      title: "AI opportunity and readiness assessments",
      detail: "A plain-English review of where time goes in your business and which tasks AI could realistically help with: writing, summarizing, answering common questions, organizing information or reporting.",
    },
    {
      title: "AI strategy and tool selection",
      detail: "A recommendation on which platforms, plans and add-ons are worth paying for, based on the software you use, your data and your budget. Not the one with the most hype.",
    },
    {
      title: "ChatGPT, Claude and AI platform setup",
      detail: "Accounts for you and your team, workspace settings, permissions, and reusable instructions for your most common tasks, set up in your name so you keep ownership.",
    },
    {
      title: "Plugins, connectors and integrations",
      detail: "Connecting AI to tools like QuickBooks Online, Google Workspace, Microsoft 365 or your CRM through official, supported integrations, where your plan and account allow it.",
    },
    {
      title: "AI workflow implementation",
      detail: "Practical workflows for everyday work: drafting replies, summarizing documents and inboxes, preparing reports, with a person reviewing anything that matters.",
    },
    {
      title: "AI agents for routine work",
      detail: "AI agents that check for work on a schedule, such as new inquiries, open estimates or a busy inbox, work out what each item needs and prepare the reply or follow-up for you to approve. Anything sent to a customer, involving money or changing your records waits for a person, and every run is logged. It's a newer kind of setup for us, so each one starts in draft-only mode in your own accounts.",
    },
    {
      title: "Training and usage guidelines",
      detail: "One-on-one or team training on using the tools for your actual work, writing good instructions, and what information should never be shared with AI.",
    },
    {
      title: "Implementation support and ongoing guidance",
      detail: "Testing with real tasks, simple documentation, and follow-up support. AI tools change quickly, so ongoing guidance is available on request.",
    },
  ],
  schemaDescription:
    "AI opportunity assessments, AI strategy, tool selection, ChatGPT and Claude setup, plugins and integrations, AI workflows, AI agents with human approval, training and ongoing guidance for small businesses.",
};

// Service added Dec 2026. Never describe it as new or newer for us (owner, 2026-12-31). Copy is limited to what commercial voice platforms
// document as standard or via supported integrations; anything else is
// confirmed per client during scoping. No pricing, partner or results claims.
export const receptionistService: Service = {
  id: "ai-receptionist",
  name: "AI Phone Receptionist",
  outcome: "Callers get a helpful answer even when no one can get to the phone.",
  highlights: [
    "Answers calls after hours or when you're busy",
    "Common questions, services and hours",
    "Caller details and call summaries",
    "Transfers to your team when needed",
  ],
  intro:
    "If calls come in while you're on a job or after hours, an AI receptionist can cover them. We help small businesses set up AI-powered phone receptionists that answer common questions, capture leads, and help manage appointments, even when your team is unavailable. Every setup is scoped in a free consultation and tested with you before it takes a real call.",
  details: [
    {
      title: "Answering calls and common questions",
      detail: "The receptionist answers on a new number or on calls forwarded from your existing line, using your services, hours and answers to the questions customers ask most.",
    },
    {
      title: "Caller details and call summaries",
      detail: "It collects each caller's name, number and reason for calling, then sends you a short summary by email or text, or logs it in your tracker or CRM where supported.",
    },
    {
      title: "Qualifying new inquiries",
      detail: "It asks the questions you'd ask a new customer, so you know which calls to return first.",
    },
    {
      title: "Appointment scheduling",
      detail: "Booking into supported calendars, such as Google Calendar, Calendly or Cal.com. Other scheduling systems are checked case by case during scoping.",
    },
    {
      title: "Handing off to a person",
      detail: "Calls transfer to you or your team when a caller asks for a person or the issue is urgent, with rules for business hours. Callers are told they're speaking with an AI assistant, and urgent calls go to a person rather than being handled by the AI.",
    },
    {
      title: "Your account, our setup",
      detail: "The voice-platform account and phone usage are in your business's name and billed to you directly, so you keep ownership. We charge for the setup and testing, with optional ongoing management.",
    },
  ],
  schemaDescription:
    "AI phone receptionist setup for small businesses: AI call answering, common questions, caller details and call summaries, lead qualification, appointment scheduling with supported calendars and transfers to staff.",
};

export const supportingServices: Service[] = [
  receptionistService,
  {
    id: "process-automation",
    name: "Business Process Automation",
    outcome: "Hand off repetitive, rule-based admin so it happens the same way every time.",
    highlights: ["Admin task automation", "Reporting and spreadsheet automation", "Workflow integrations", "Notifications and reminders"],
    intro:
      "Much of the most useful work isn't AI at all. It's ordinary automation: rules like “every Monday, pull these numbers together and email a summary.” We automate the repetitive steps so they happen reliably, using the tools you already pay for wherever possible.",
    details: [
      { title: "Administrative task automation", detail: "Repetitive copying, filing and data entry handled automatically instead of by hand." },
      { title: "Reporting and spreadsheet automation", detail: "Numbers pulled together from several spreadsheets or systems and delivered on a schedule, with an AI-written summary if that's useful." },
      { title: "Workflow integrations", detail: "Data moving between the applications you use, so the same information isn't typed in twice." },
      { title: "Notifications and reminders", detail: "Automatic alerts when something needs attention: an overdue task, a new request, a deadline coming up." },
    ],
    schemaDescription: "Automation of repetitive admin, reporting and spreadsheets, workflow integrations, notifications and reminders.",
  },
  {
    id: "customer-automation",
    name: "Customer & Sales Automation",
    outcome: "Respond to every inquiry quickly and follow up without extra admin.",
    highlights: ["Lead capture and tracking", "Customer communications", "Follow-up systems", "Review requests"],
    intro:
      "When a new customer reaches out, a fast, reliable response matters. We build the systems that capture every inquiry, let the customer know it arrived, alert the right person and keep track of follow-up. The lead system on this website is one we built and run ourselves.",
    details: [
      { title: "Lead capture and tracking", detail: "Website and form inquiries logged automatically in a tracker, such as a Google Sheet or your CRM, with a status for follow-up." },
      { title: "Customer communications", detail: "Instant confirmations and acknowledgments so customers know their request arrived, from your own business email address." },
      { title: "Follow-up systems", detail: "Reminders when a lead hasn't been contacted, so nothing goes cold while you're on a job." },
      { title: "Review requests", detail: "A Google review request sent at the right moment, such as when a job is marked complete." },
      { title: "Customer workflow automation", detail: "Appointment and inquiry workflows that route each request to the right person." },
    ],
    schemaDescription: "Lead capture and tracking, customer communications, follow-up systems, review requests and customer workflow automation.",
  },
  {
    id: "websites",
    name: "Websites & Digital Solutions",
    outcome: "A fast, professional website that turns visitors into inquiries.",
    highlights: ["Websites and landing pages", "Lead forms", "Website integrations", "Custom digital tools"],
    intro:
      "A clean, credible website that works on every screen and is connected to the systems behind it, so an inquiry on your site becomes a lead you can act on. A website can be a project on its own or part of a broader engagement.",
    details: [
      { title: "Websites and landing pages", detail: "Modern, fast sites designed and built for small businesses, readable on phones and computers." },
      { title: "Lead forms", detail: "Contact and quote forms with spam protection, connected to email alerts and a tracker." },
      { title: "Website integrations", detail: "Your site connected to the tools you use: email, spreadsheets, scheduling or your CRM." },
      { title: "Custom digital tools", detail: "Small purpose-built tools where off-the-shelf software doesn't fit, when they're worth building." },
    ],
    schemaDescription: "Website design and development, landing pages, lead forms, website integrations and custom digital tools.",
  },
];

export const allServices: Service[] = [aiService, ...supportingServices];

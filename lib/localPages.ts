// Local search landing pages (Dec 2026 drafts). Copy rules, same as the rest of the site: AI first; no prices;
// no clients, results or reviews we don't have; integrations "where supported"; no OpenAI/Anthropic partnership
// claims; no legal, tax or accounting advice; never claim a business misses calls or loses work. Each page is
// written for its own search (a place or a service), not a copy of another page with the town swapped.

export type LocalPage = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  intro: string;
  towns?: { label: string; list: string[] };
  helpTitle: string;
  help: { title: string; text: string; href: string; link: string }[];
  howTitle: string;
  how: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  areaServed: string[]; // structured data
  finderLocation: string; // analytics label
};

export const localPages: LocalPage[] = [
  {
    slug: "ai-consulting-murfreesboro-tn",
    metaTitle: "AI Consulting in Murfreesboro, TN & Rutherford County | Ward Consulting",
    metaDescription:
      "Local AI consulting and automation for small businesses in Murfreesboro, Smyrna, La Vergne and across Rutherford County: ChatGPT and Claude setup, team training, workflow automation and AI phone receptionists. Free 15-minute consultation.",
    eyebrow: "Murfreesboro & Rutherford County",
    title: "AI consulting for Murfreesboro and Rutherford County businesses",
    intro:
      "Ward Consulting is based in Murfreesboro. We help small businesses across Rutherford County put AI to work on the everyday tasks that eat up the week: writing replies, quotes and documents, following up, keeping records straight, and answering the phone. Plain English, set up in your own accounts, and honest about where AI isn't worth it.",
    towns: {
      label: "Where we work in Rutherford County",
      list: ["Murfreesboro", "Smyrna", "La Vergne", "Christiana", "Rockvale", "Eagleville", "Lascassas"],
    },
    helpTitle: "What local businesses ask us about",
    help: [
      {
        title: "Getting the team set up on ChatGPT or Claude",
        text: "The right business plan, workspace settings, reusable instructions for your common tasks, and clear rules for what never goes into an AI tool.",
        href: "/chatgpt-claude-training",
        link: "ChatGPT & Claude setup and training",
      },
      {
        title: "Automating the follow-up",
        text: "New inquiries confirmed right away, quotes followed up on a schedule, and review requests sent to every customer the same way.",
        href: "/services#customer-automation",
        link: "Customer & Sales Automation",
      },
      {
        title: "Cutting the double typing",
        text: "Details copied from email or forms into QuickBooks, a CRM or a spreadsheet, moved automatically through supported integrations.",
        href: "/services#process-automation",
        link: "Business Process Automation",
      },
      {
        title: "Answering calls you can't take",
        text: "An AI receptionist that answers in your business's name when you're busy or closed, takes the caller's details and sends you a summary. It's a newer service for us, so every setup is tested with you first.",
        href: "/services#ai-receptionist",
        link: "AI Phone Receptionist",
      },
    ],
    howTitle: "Working with a local firm",
    how: [
      { title: "Start with a free 15-minute call", text: "You tell us where the time goes. We tell you honestly whether AI or automation fits, or whether something simpler would do." },
      { title: "Mostly by video call", text: "Most of the work happens by video call and screen share, so it fits around your day. If you'd rather meet in person, we're local and can do that too." },
      { title: "A written scope and an upfront quote", text: "One clear first project, what's included and what isn't, and the price before any work starts." },
      { title: "Training on your real work", text: "Hands-on training for whoever will use it, a one-page guide, and a check-in once it's been running a couple of weeks." },
    ],
    faqs: [
      {
        q: "Do you work with businesses outside Murfreesboro?",
        a: "Yes. We work across Rutherford County, including Smyrna, La Vergne, Christiana, Rockvale, Eagleville and Lascassas, and with businesses in Nashville and the rest of Middle Tennessee. Remote clients anywhere are welcome too.",
      },
      {
        q: "Can we meet in person?",
        a: "Yes, if you'd prefer. Most work happens by video call, but we're based in Murfreesboro and can meet in person in Rutherford County when it's useful.",
      },
      {
        q: "What kinds of businesses do you help?",
        a: "Small businesses with 1 to 50 people: home and trade services, professional offices like bookkeeping, insurance and real estate, appointment-based businesses, and retail or food businesses with a busy back office.",
      },
      {
        q: "How much does it cost?",
        a: "Every project is quoted upfront after a free consultation, based on what you actually need. There's no obligation, and we'll tell you if a task isn't worth automating.",
      },
      {
        q: "We're not technical. Is that a problem?",
        a: "No. That's who we work with. Everything is explained in plain English, set up in your accounts, and handed over with training and a short written guide.",
      },
    ],
    areaServed: ["Murfreesboro, TN", "Smyrna, TN", "La Vergne, TN", "Christiana, TN", "Rockvale, TN", "Eagleville, TN", "Lascassas, TN", "Rutherford County, TN"],
    finderLocation: "local_murfreesboro",
  },
  {
    slug: "ai-consulting-nashville-tn",
    metaTitle: "AI Consulting for Nashville & Middle Tennessee Small Businesses | Ward Consulting",
    metaDescription:
      "Practical AI consulting for small businesses in Nashville, Franklin, Brentwood, Mt. Juliet and across Middle Tennessee: ChatGPT and Claude setup and training, workflow automation and AI phone receptionists. Free 15-minute consultation.",
    eyebrow: "Nashville & Middle Tennessee",
    title: "AI consulting for small businesses in Nashville and Middle Tennessee",
    intro:
      "Most small businesses around Nashville already have someone trying ChatGPT or Claude. What's usually missing is a setup the whole team can trust: the right plan, clear rules for client information, and AI pointed at the tasks that actually repeat every week. That's the work we do, for businesses of 1 to 50 people.",
    towns: {
      label: "Where we work around Nashville",
      list: ["Nashville", "Franklin", "Brentwood", "Nolensville", "Mt. Juliet", "Lebanon", "Hendersonville", "Gallatin", "Spring Hill"],
    },
    helpTitle: "Where we usually start",
    help: [
      {
        title: "A team setup for ChatGPT or Claude",
        text: "Business plans instead of personal accounts, shared instructions and approved answers, and training so everyone uses it the same careful way.",
        href: "/chatgpt-claude-training",
        link: "ChatGPT & Claude setup and training",
      },
      {
        title: "AI connected to the tools you already use",
        text: "Google Workspace, Microsoft 365, QuickBooks Online or your CRM, through official connectors where your plan supports them.",
        href: "/ai-tools",
        link: "AI Tools, Plugins & Integrations",
      },
      {
        title: "Workflows that run on their own",
        text: "Intake forms that fill in your records, reports that build themselves, and reminders that go out without anyone remembering to send them.",
        href: "/services#process-automation",
        link: "Business Process Automation",
      },
      {
        title: "A first project with a clear finish line",
        text: "Not sure where to begin? The AI Quick Start is a small, fixed-scope first project: one tool, one workflow, training and a written handoff.",
        href: "/services#ai-consulting",
        link: "AI Consulting & Implementation",
      },
    ],
    howTitle: "How it works",
    how: [
      { title: "A free 15-minute call", text: "You tell us where the time goes. We tell you honestly whether AI fits, or whether something simpler would do." },
      { title: "By video call", text: "Projects run by video call and screen share, so there's no travel on either side. In-person visits are possible if you'd prefer." },
      { title: "A written scope and an upfront quote", text: "One clear first project, what's included and what isn't, and the price before any work starts." },
      { title: "Set up in your name", text: "Accounts, data and logins stay with your business. We test with real examples before anything goes live, then train your team." },
    ],
    faqs: [
      {
        q: "Are you based in Nashville?",
        a: "We're based in Murfreesboro, about 35 miles southeast, and work with businesses across Nashville and Middle Tennessee. Most work happens by video call; in-person visits are possible if you'd prefer.",
      },
      {
        q: "ChatGPT or Claude: which should my team use?",
        a: "It depends on your work and the software you already use. Both offer business plans for small teams. We help you pick based on your tasks, your data and your budget, not on hype.",
      },
      {
        q: "Is it safe to use AI with client information?",
        a: "It can be, with the right setup. Use a business plan, not personal accounts, and decide upfront what never goes into an AI tool, like tax IDs and account numbers. OpenAI and Anthropic both say they don't train on business-plan data by default; check the current terms for the plan you choose.",
      },
      {
        q: "How much does it cost?",
        a: "Every project is quoted upfront after a free consultation, based on what you actually need. There's no obligation.",
      },
    ],
    areaServed: ["Nashville, TN", "Franklin, TN", "Brentwood, TN", "Nolensville, TN", "Mt. Juliet, TN", "Lebanon, TN", "Hendersonville, TN", "Gallatin, TN", "Spring Hill, TN", "Middle Tennessee"],
    finderLocation: "local_nashville",
  },
  {
    slug: "chatgpt-claude-training",
    metaTitle: "ChatGPT & Claude Setup and Training for Small Business Teams | Ward Consulting",
    metaDescription:
      "Hands-on ChatGPT and Claude setup and training for small business teams in Middle Tennessee and remotely: the right business plan, workspace setup, reusable instructions for your tasks, privacy rules and training on your real work.",
    eyebrow: "ChatGPT & Claude for your team",
    title: "ChatGPT and Claude setup and training for small business teams",
    intro:
      "Plenty of teams already use AI, each person in their own way, often on personal accounts. We turn that into a setup the whole business can rely on: the right plan, instructions written for your work, clear rules about what stays out, and hands-on training using your real tasks.",
    helpTitle: "What's included",
    help: [
      {
        title: "Choosing the right plan",
        text: "Which tool and plan fits your team, what's worth paying for, and what isn't. Business plans keep your data out of model training by default, according to OpenAI and Anthropic.",
        href: "/ai-tools",
        link: "AI Tools, Plugins & Integrations",
      },
      {
        title: "Workspace setup in your name",
        text: "Accounts for your team, permissions, shared projects, and connectors to Google Workspace, Microsoft 365 or QuickBooks Online where your plan supports them.",
        href: "/ai-tools",
        link: "How connectors work",
      },
      {
        title: "Instructions for your common tasks",
        text: "Reusable instructions and an approved-answers library for the things you write every week: replies, quotes, proposals, job summaries, meeting notes.",
        href: "/guides/first-workflow-to-automate",
        link: "Guide: picking your first task",
      },
      {
        title: "Hands-on training and a written guide",
        text: "A session for the people who'll use it, built around your real work, plus a one-page guide covering good instructions and what never to paste in.",
        href: "/services#ai-consulting",
        link: "AI Consulting & Implementation",
      },
    ],
    howTitle: "How it works",
    how: [
      { title: "A free 15-minute call", text: "Who's using AI today, for what, and where you'd like it to help. We'll be honest if your team doesn't need any of this." },
      { title: "A look at a week of work", text: "We find the two or three tasks your team repeats most, the ones worth building instructions for first." },
      { title: "Setup and testing", text: "We set up the workspace and instructions, then test them on your real emails and documents until the results are reliable." },
      { title: "Training and a check-in", text: "A hands-on session by video (or in person if you'd prefer), then a check-in once your team has used it for a couple of weeks." },
    ],
    faqs: [
      {
        q: "We already use ChatGPT. Why would we need this?",
        a: "Most teams use it individually, with no shared instructions and no rules about client information. A proper setup makes results more consistent, keeps business data in a business account and saves everyone rebuilding the same prompts.",
      },
      {
        q: "Do you train in person?",
        a: "Training usually runs by video call, which works well for small teams. If you'd prefer in person, we can arrange that in the Murfreesboro area.",
      },
      {
        q: "Do we need to pay for ChatGPT or Claude?",
        a: "For a team handling customer or business information, we recommend a business plan rather than free or personal accounts. Subscriptions are billed to you directly by the vendor; we'll help you pick the right one.",
      },
      {
        q: "Are you partnered with OpenAI or Anthropic?",
        a: "No. We're independent, so we recommend whichever tool fits your work.",
      },
      {
        q: "How much does it cost?",
        a: "It's quoted upfront after a free consultation, based on team size and what you need set up.",
      },
    ],
    areaServed: ["Murfreesboro, TN", "Rutherford County, TN", "Nashville, TN", "Middle Tennessee", "United States"],
    finderLocation: "local_training",
  },
];

export function localPageBySlug(slug: string) {
  return localPages.find((p) => p.slug === slug);
}

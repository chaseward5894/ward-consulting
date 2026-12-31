export type Faq = { question: string; answer: string };

// Homepage: the six questions most visitors ask first
export const homeFaqs: Faq[] = [
  {
    question: "What does AI consulting actually involve for a small business?",
    answer:
      "It starts with how your business runs today. We look for tasks where AI can save real time, such as writing, summarizing, answering common questions, organizing information and reporting. Then we recommend tools that fit, set them up, connect them to your existing software where that's supported, and train you and your team. Where AI isn't the right fit, we'll say so and suggest what is.",
  },
  {
    question: "Can you set up ChatGPT or Claude and connect it to our other tools?",
    answer:
      "Yes. We help you pick the right plan, set up accounts for you and your team, configure workspace settings, plugins and connectors, and create reusable instructions for your common tasks. Many popular tools, such as QuickBooks Online, Google Workspace, Microsoft 365 and common CRMs, offer official connections. What's available depends on the software, your plan and your account permissions, so we check your setup first.",
  },
  {
    question: "Will this work with the software we already use?",
    answer:
      "That's where we start. We work with the tools you already pay for wherever possible and only suggest something new when it's clearly worth it. Where no official connection exists, we'll tell you whether a custom integration is feasible and worth the cost.",
  },
  {
    question: "How much does it cost?",
    answer:
      "Every project is scoped individually, so there's no fixed price list. Starter projects, like an AI Quick Start or an AI phone receptionist setup, have a defined scope, so they're quick to quote. After a free consultation you get a clear scope and an upfront quote before anything begins, with no obligation to go ahead. Any third-party software subscriptions are separate and paid directly to the provider.",
  },
  {
    question: "Do I need to be technical?",
    answer:
      "No. Most of our clients aren't, and that's exactly who we're here for. We explain things in plain English, handle the setup, and train you on whatever you'll use day to day.",
  },
  {
    question: "Do you still do automation and websites?",
    answer:
      "Yes. Business process automation, customer and sales systems like lead capture and follow-up, and websites are all part of what we do, as standalone projects or alongside AI work. Not everything should be AI, and we'll recommend whichever fits the job.",
  },
];

// /ai-tools: questions about choosing, connecting and safely using AI tools
export const aiToolsFaqs: Faq[] = [
  {
    question: "Can you help us choose between different AI platforms?",
    answer:
      "Yes. We compare options against how your business actually works: the software you use, the tasks you want help with, your data and your budget. You get a plain-English recommendation. The goal is the tool that fits, not the one with the most hype.",
  },
  {
    question: "How is our business information protected?",
    answer:
      "We connect tools only through official sign-in and authorization methods, never shared passwords. Each tool gets only the access it needs, sensitive actions like sending emails or payments are set up to need your approval where the tool supports it, and accounts are created in your name so you keep ownership and control. We also review each provider's data and privacy settings with you. If your business has specific compliance requirements, tell us up front and we'll be honest about whether we're the right fit.",
  },
  {
    question: "Do we need additional subscriptions?",
    answer:
      "Sometimes. Many AI integrations require a paid plan on the AI platform, the connected software, or both, and those costs are set by the providers. We'll explain what each option needs and costs before you sign up for anything, and if a free tool or something you already pay for will do the job, we'll recommend that.",
  },
  {
    question: "Will AI make decisions for our business?",
    answer:
      "No. We set AI tools up to assist, by preparing, organizing and drafting, with people reviewing anything consequential. Financial, legal, payroll and customer-facing decisions stay with you and your qualified staff. Our role is technical setup, integration and training; we don't provide legal, accounting, tax or investment advice.",
  },
  {
    question: "Can AI agents handle work on their own?",
    answer:
      "Some routine work, within limits. An AI agent can check for new inquiries, open estimates or a busy inbox on a schedule, work out what each item needs and prepare the reply or follow-up. We set them up so anything that goes to a customer, involves money or changes your records waits for your approval, and every run is logged. It's a newer kind of setup for us, so we start in draft-only mode in your own accounts and turn more on only once you trust it. If a simpler automation does the job, we'll recommend that instead.",
  },
  {
    question: "Will callers know they're talking to an AI receptionist?",
    answer:
      "Yes. We set receptionists up to say they're an AI assistant, to transfer to a person when a caller asks or the issue is urgent, and never to handle emergencies. If calls are recorded, callers are told at the start. We also review what call data the platform keeps and for how long, and adjust it to fit your business.",
  },
  {
    question: "Will you train our employees?",
    answer:
      "Yes. Training can be one-on-one or for your whole team, and covers using the tools for your actual work, writing good instructions, and the ground rules for what information should and shouldn't be shared with AI.",
  },
];

// /services: practical questions about projects
export const servicesFaqs: Faq[] = [
  {
    question: "Is everything you build actually AI?",
    answer:
      "No, and we'll always be clear about the difference. Many of the most useful improvements are simple rule-based automations, like sending a confirmation email when a form is submitted. AI is useful for drafting, summarizing and sorting information. We recommend whichever fits the job.",
  },
  {
    question: "How long does a project take?",
    answer:
      "It depends on the scope. Setting up a single AI tool or a training session is much quicker than a broader implementation. You'll get a realistic timeline with your quote, before any work starts.",
  },
  {
    question: "What happens after it's set up?",
    answer:
      "Every project ends with a walkthrough and simple documentation so you know how things work. Follow-up support is available after delivery, and ongoing support arrangements are available on request, which helps because AI tools change quickly.",
  },
  {
    question: "How does an AI phone receptionist work, and what does it cost to run?",
    answer:
      "It answers calls on a number you choose or calls forwarded from your existing line, handles common questions, collects caller details, and sends you a summary, transferring to a person when needed. It runs on a commercial voice platform, in an account in your business's name, and the platform and phone usage are billed to you directly by the provider, usually per minute. We charge for scoping, setup and testing, with optional ongoing management. Every setup is quoted individually after a free consultation.",
  },
  {
    question: "Do you only work with businesses in Middle Tennessee?",
    answer:
      "No. Middle Tennessee is home base and local businesses can meet in person, but consultations, AI setup, training and automation can all be done remotely, so we're glad to help businesses anywhere.",
  },
];

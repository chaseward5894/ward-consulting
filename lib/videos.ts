// Web copies of the videos produced in the separate WardConsultingVideos project.
// The full-quality masters (and the 9:16 social versions) live there, not in this repo.
// Every label here must stay honest: what is real, what is example data, what is illustration.

export type VideoKind = "Real system" | "Our own website" | "Illustrative example" | "Brand overview";

export type Video = {
  id: string;
  title: string;
  shortTitle: string;
  src: string;
  poster: string;
  duration: string; // human readable, e.g. "0:49"
  seconds: number;
  kind: VideoKind;
  summary: string;
  whatIsReal: string;
  service: { label: string; href: string };
  transcript: string[];
};

export const videos: Video[] = [
  {
    id: "overview",
    title: "Ward Consulting in under a minute",
    shortTitle: "Overview",
    src: "/videos/04-ward-consulting-brand-mia.mp4",
    poster: "/videos/04-ward-consulting-brand.jpg",
    duration: "0:49",
    seconds: 49,
    kind: "Brand overview",
    summary:
      "What we do and how we think about it: practical AI, automation that removes busywork, customer workflows that never drop an inquiry, and websites that make it easy to reach you.",
    whatIsReal:
      "A promotional overview. It combines real footage of this website and its lead system with illustrative screens built on example data. It does not show a client project.",
    service: { label: "Explore our services", href: "/services" },
    transcript: [
      "Most small businesses don't need more software. They need less busywork.",
      "Ward Consulting helps you put AI to work, practically. We help you choose tools like ChatGPT and Claude, set them up, connect them to the software you already use, and train your team.",
      "We automate repetitive work, like reports, data entry, and follow-up reminders, with people still approving what matters.",
      "We build customer workflows, so every inquiry is acknowledged, routed, and tracked.",
      "And we build modern websites that make it easy for customers to reach you.",
      "Business first. Technology second. AI only where it genuinely helps.",
      "Ward Consulting. Request a free consultation at wardconsultingco.com.",
    ],
  },
  {
    id: "lead-capture",
    title: "Lead capture, from form to follow-up",
    shortTitle: "Lead Capture System",
    src: "/videos/01-lead-capture-demo-mia.mp4",
    poster: "/videos/01-lead-capture-demo.jpg",
    duration: "0:45",
    seconds: 45,
    kind: "Real system",
    summary:
      "The system behind this website's consultation form: an instant owner alert, an automatic confirmation to the customer, and every request logged and tracked in Google Sheets.",
    whatIsReal:
      "The website and form are real and the workflow runs on this site today. The demo submission was not sent, and the customer, emails and spreadsheet row shown use example data (“Riley Demo”, example.com).",
    service: { label: "Customer & Sales Automation", href: "/services#customer-automation" },
    transcript: [
      "When a new customer reaches out, every minute counts. Here's the lead capture system running on the Ward Consulting website.",
      "A customer fills out a short form, in plain English, from a phone or a computer.",
      "The business owner gets an email alert with every detail. Hitting reply goes straight to the customer.",
      "At the same time, the customer receives a confirmation, so they know their request arrived.",
      "Every request is logged in Google Sheets, marked New, with a reference number, ready for follow-up.",
      "Ward Consulting builds workflows like this around the tools you already use. Request a free consultation at wardconsultingco.com.",
    ],
  },
  {
    id: "ai-integrations",
    title: "AI that works with the software you already use",
    shortTitle: "AI Consulting & Integrations",
    src: "/videos/02-ai-consulting-integrations-mia.mp4",
    poster: "/videos/02-ai-consulting-integrations.jpg",
    duration: "0:29",
    seconds: 29,
    kind: "Illustrative example",
    summary:
      "How we help you choose ChatGPT or Claude, connect supported apps like QuickBooks or Google Workspace, and set them up to draft routine work for a person to approve.",
    whatIsReal:
      "The website footage is real. The AI assistant screen is an illustration with example data, not a specific product or a client's system. Product names are trademarks of their owners; we are not affiliated with or endorsed by them.",
    service: { label: "AI Tools & Integrations", href: "/ai-tools" },
    transcript: [
      "ChatGPT and Claude can now connect to the software your business already runs on.",
      "We help you choose the right tools, set them up securely, and connect supported apps like QuickBooks or Google Workspace.",
      "Then we configure them to summarize information and draft routine work, with people approving what matters.",
      "And we train your team to use them with confidence. Book a free consultation at wardconsultingco.com.",
    ],
  },
  {
    id: "websites",
    title: "Built for every screen",
    shortTitle: "Websites & Digital Solutions",
    src: "/videos/03-website-digital-solutions-mia.mp4",
    poster: "/videos/03-website-digital-solutions.jpg",
    duration: "0:14",
    seconds: 14,
    kind: "Our own website",
    summary:
      "A quick look at a modern, fast website that works on phones and computers, with a lead form wired into the business behind it.",
    whatIsReal: "Real footage of the Ward Consulting website, which we designed and built, on desktop and mobile.",
    service: { label: "Websites & Digital Solutions", href: "/services#websites" },
    transcript: ["Modern websites that look sharp on every screen, and make it easy for customers to reach you."],
  },
];

export const featuredVideo = videos[0];
export const demoVideos = videos.slice(1);

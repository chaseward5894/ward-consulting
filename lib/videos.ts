// Web copies of the videos produced in the separate WardConsultingVideos project.
// The full-quality masters live there, not in this repo.
// Every label here must stay honest: what is real, what is example data, what is illustration.

export type VideoKind = "Real system" | "Our own website" | "Illustrative example" | "Brand overview" | "Working demo";

// The fields a player needs; the 9:16 short versions only have these plus a transcript
export type PlayableVideo = {
  id: string;
  title: string;
  src: string;
  poster: string;
  duration: string;
  seconds: number;
};

export type ShortVideo = PlayableVideo & { transcript: string[] };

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
  short?: ShortVideo; // a vertical cut of the same video, made for phones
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

// Shown on the Our Work page only. Built on the made-up "Sample Creek Heating & Air" demo
// (WardSDR demos/kits); the narration and captions match the approved 2026-12-30 renders.
export const workingDemos: Video[] = [
  {
    id: "estimate-follow-up",
    title: "Estimate follow-up that doesn't slip",
    shortTitle: "Estimate Follow-Up",
    src: "/videos/05-estimate-followup-demo.mp4",
    poster: "/videos/05-estimate-followup-demo.jpg",
    duration: "1:08",
    seconds: 68,
    kind: "Working demo",
    summary:
      "Estimates that go quiet land on a short follow-up list each morning, with a check-in on business day 3 and a last note on business day 10. AI drafts each message from the real estimate details, and the owner reads it, edits it and sends it.",
    whatIsReal:
      "A working demo we built and ran for a made-up heating company, Sample Creek Heating & Air. The estimate list and the morning email are screenshots of the demo running in Google Sheets and Gmail, and the follow-up draft is the text the AI actually wrote in our test. The pushy draft was written badly on purpose to test the check. The approve button is an illustration, and in the demo nothing is sent. Every name, job and price is sample data.",
    service: { label: "Customer & Sales Automation", href: "/services#customer-automation" },
    transcript: [
      "Most estimates don't get a no. They just go quiet.",
      "Here's a heating company's estimate list. Two estimates are past their follow-up date. Nobody meant to forget.",
      "So we set the timing. A friendly check-in on business day 3, a last note on business day 10, and then it stops, or sooner if the customer decides.",
      "Each morning, the owner gets a short list of who's due.",
      "For Drew's $11,400 estimate, AI wrote this draft: the right total, what the job was, and an offer to talk it through.",
      "Each draft is checked first. In our test, a pushy draft, “sign this week, 10% off,” was held for a person instead.",
      "You read it, change anything you like, and send it yourself. Nothing goes out on its own.",
      "Want this for your estimates? Book a free consultation. Ward Consulting. Make AI work for your business.",
    ],
    short: {
      id: "estimate-follow-up-short",
      title: "Estimate follow-up, short version",
      src: "/videos/05-estimate-followup-reel.mp4",
      poster: "/videos/05-estimate-followup-reel.jpg",
      duration: "0:27",
      seconds: 27,
      transcript: [
        "You sent the estimate. Then nothing.",
        "No yes, no no. And following up keeps slipping.",
        "Now each morning starts with a list of who's due, and AI writes a friendly first draft with the right price.",
        "You read it, change it, and send it yourself.",
        "Ward Consulting. Make AI work for your business.",
      ],
    },
  },
  {
    id: "technician-reports",
    title: "From truck notes to finished paperwork",
    shortTitle: "Technician Reports",
    src: "/videos/06-technician-reports-demo.mp4",
    poster: "/videos/06-technician-reports-demo.jpg",
    duration: "1:06",
    seconds: 66,
    kind: "Working demo",
    summary:
      "A tech's quick notes from the job become a clean summary for the office, a parts list and a plain-English note for the customer. The completion form fills in from the job record, and the office reviews everything before it goes out.",
    whatIsReal:
      "A working demo for the same made-up heating company. The completion form is a screenshot of a document the demo created in Google Docs, and the office summary, parts list and customer note are the text the AI actually wrote in our test. The draft with the extra part and warranty was written badly on purpose to test the check. The phone and the review step are illustrations. Every name and job is sample data.",
    service: { label: "Business Process Automation", href: "/services#process-automation" },
    transcript: [
      "Your tech finishes the job and sends notes like this. Then someone in the office has to make sense of them.",
      "The tech types them, or talks into the phone's keyboard, and it types for them.",
      "AI writes a clean summary for the office, lists the parts used, and writes a friendly note for the customer that explains what was wrong and what was done.",
      "The completion form fills in from the job record, and the warranty line comes from the company's written policy.",
      "Jobs that aren't finished don't get a form.",
      "Each draft is checked against the notes. In our test, a draft that added a part the tech never mentioned, plus a 10-year warranty, was held for a person.",
      "The office reviews it, then sends it.",
      "Want cleaner paperwork from the field? Book a free consultation. Ward Consulting. Make AI work for your business.",
    ],
    short: {
      id: "technician-reports-short",
      title: "Technician reports, short version",
      src: "/videos/06-technician-reports-reel.mp4",
      poster: "/videos/06-technician-reports-reel.jpg",
      duration: "0:25",
      seconds: 25,
      transcript: [
        "This is what the office gets from the truck.",
        "AI turns it into a clean summary for the office, and a plain-English note for the customer.",
        "And the completion form fills in from the job record.",
        "Someone in the office checks it before it goes out.",
        "Ward Consulting. Make AI work for your business.",
      ],
    },
  },
];

export const ourWorkVideos: Video[] = [...videos, ...workingDemos];

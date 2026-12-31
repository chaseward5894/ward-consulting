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
      "Practical AI for small businesses. We pick the right tools, set them up around the software you already run, and train your team, so less of your week goes to busywork.",
    whatIsReal:
      "A brand overview: real footage of our website plus illustrative screens.",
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
      "Never leave a new customer waiting. Every inquiry gets an instant confirmation, you get an alert with every detail, and each request is logged and tracked so none slip through.",
    whatIsReal:
      "The real system running on this website. Customer details are example data.",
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
      "Put ChatGPT or Claude to work inside the tools you already use, like QuickBooks or Google Workspace where supported. AI drafts the routine work; your team reviews and approves.",
    whatIsReal:
      "An illustration with example data. We're not affiliated with these products.",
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
      "A fast, modern website that looks sharp on every screen and makes it easy for customers to reach you.",
    whatIsReal:
      "Our own website, designed and built by us.",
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
      "Win back the estimates that go quiet. Each morning you get a short list of who's due, with a friendly follow-up already drafted by AI from the real price and job. Make any changes and hit send.",
    whatIsReal:
      "A working demo for a made-up heating company. The drafts are real AI output from our test.",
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
      "Turn rough truck notes into finished paperwork. AI writes the office summary, the parts list and a plain-English note for the customer, and the completion form fills itself in. Your office reviews and sends.",
    whatIsReal:
      "A working demo for a made-up heating company. The written text is real AI output from our test.",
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
  {
    id: "quickbooks-sync",
    title: "Finished jobs to QuickBooks invoices, checked first",
    shortTitle: "QuickBooks Job Sync",
    src: "/videos/07-quickbooks-sync-demo.mp4",
    poster: "/videos/07-quickbooks-sync-demo.jpg",
    duration: "1:04",
    seconds: 64,
    kind: "Working demo",
    summary:
      "Stop typing jobs into QuickBooks twice. Finished jobs become invoices on their own when the customer, item and price check out, and anything unclear waits for your bookkeeper. No job gets invoiced twice, and nothing goes out unchecked.",
    whatIsReal:
      "A working demo for a made-up heating company, tested in a QuickBooks practice company.",
    service: { label: "Business Process Automation", href: "/services#process-automation" },
    transcript: [
      "If your office types finished jobs into QuickBooks by hand, here's what a simple sync can do.",
      "Each finished job is matched to a customer by email or phone, never by name alone. New customers are added, and blank phone numbers are filled in. Nothing is overwritten or deleted.",
      "Five invoices were created, $1,215.50 in total.",
      "Anything unclear waited for a person: two customers sharing one email, a job with no price, a job with no matching product, and an email that didn't match QuickBooks.",
      "Run a second time, it created nothing new. Each job is invoiced once.",
      "No invoice was emailed. Your bookkeeper checks each one, then sends it from QuickBooks.",
      "Typing jobs in twice? Book a free consultation. Ward Consulting. Make AI work for your business.",
    ],
    short: {
      id: "quickbooks-sync-short",
      title: "QuickBooks job sync, short version",
      src: "/videos/07-quickbooks-sync-reel.mp4",
      poster: "/videos/07-quickbooks-sync-reel.jpg",
      duration: "0:34",
      seconds: 34,
      transcript: [
        "If your office types finished jobs into QuickBooks by hand, this is for you.",
        "When a job's customer, item and price all check out, the sync turns it into a QuickBooks invoice.",
        "If anything is missing or unclear, like no price or two possible customers, the job waits for a person instead.",
        "No invoice is emailed. Your bookkeeper checks each one, then sends it.",
        "Ward Consulting. Make AI work for your business.",
      ],
    },
  },
  {
    id: "website-requests",
    title: "Website requests, sorted as they arrive",
    shortTitle: "Website Request Sorting",
    src: "/videos/08-website-requests-demo.mp4",
    poster: "/videos/08-website-requests-demo.jpg",
    duration: "1:18",
    seconds: 78,
    kind: "Working demo",
    summary:
      "Stop sorting the inbox by hand. Every website request is labeled the moment it arrives: quotes to the owner, service calls and billing to the office, a reply written for each customer, and spam kept out of the way.",
    whatIsReal:
      "A working demo for a made-up heating company, built and tested in Make.",
    service: { label: "Customer & Sales Automation", href: "/services#customer-automation" },
    transcript: [
      "If your website requests all land in one inbox, someone has to read and sort every one.",
      "Here's a simple workflow we built in Make to sort them.",
      "A customer writes: “AC is making a rattling noise, can someone come out this week?” The workflow labels it for the office, and writes a reply, with the number to call for anything urgent.",
      "A quote request is labeled for the owner. A billing question goes to the office. And if the ZIP code is outside the service area, the office checks before anything is booked.",
      "Spam is kept, but no reply is written for it.",
      "As a backup, a request that mentions a gas smell, smoke or a carbon monoxide alarm is labeled urgent, and its reply starts with the safety steps. A label doesn't alert anyone, so we'd also print the safety steps on the form itself.",
      "Eleven requests, all sorted correctly. A real setup gets tested on your own requests and watched after launch.",
      "Want your requests sorted for you? Book a free consultation. Ward Consulting. Make AI work for your business.",
    ],
    short: {
      id: "website-requests-short",
      title: "Website request sorting, short version",
      src: "/videos/08-website-requests-reel.mp4",
      poster: "/videos/08-website-requests-reel.jpg",
      duration: "0:37",
      seconds: 37,
      transcript: [
        "A customer fills out your website form: “AC is making a rattling noise. Can someone come out this week?”",
        "The workflow labels it for the office, and writes a reply: we got your request, and we'll call you back.",
        "Quote requests are labeled for the owner, billing questions for the office, and spam is kept but never answered.",
        "And we'd print the gas-safety steps right on the form, so they're there even if the workflow isn't.",
        "Ward Consulting. Make AI work for your business.",
      ],
    },
  },
];

export const ourWorkVideos: Video[] = [...videos, ...workingDemos];

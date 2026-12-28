// Shared between the contact form and /api/contact so the options and the
// server-side validation can't drift apart.

export const serviceInterests = [
  "AI Consulting & Implementation",
  "AI Phone Receptionist",
  "Business & Customer Automation",
  "Website & Digital Solutions",
  "Not Sure — Need Guidance",
] as const;

type Interest = (typeof serviceInterests)[number];

// Labels used by earlier versions of the form. A visitor with an old copy of the
// page open can still submit, and the lead is recorded under the current label.
export const legacyServiceInterests: Record<string, Interest> = {
  "AI Quick Start": "AI Consulting & Implementation",
  "AI Tools, Plugins & Integrations": "AI Consulting & Implementation",
  "Business Process Automation": "Business & Customer Automation",
  "Customer & Sales Automation": "Business & Customer Automation",
  "AI Consulting or Training": "AI Consulting & Implementation",
  "Workflow Automation": "Business & Customer Automation",
  "Lead or Customer Automation": "Business & Customer Automation",
  "Website or Digital Solution": "Website & Digital Solutions",
};

// Links such as /?service=ai-receptionist#contact preselect an interest
export const interestFromLink: Record<string, Interest> = {
  "ai-receptionist": "AI Phone Receptionist",
  "ai-quick-start": "AI Consulting & Implementation",
};

// The same five groups the AI Opportunity Finder asks about, so office businesses
// (accounting, insurance, property management) see themselves in the list.
export const businessTypes = [
  "Home or trade services (HVAC, plumbing, electrical, roofing, cleaning)",
  "Professional office (accounting, insurance, real estate, property management)",
  "Appointment-based (health, wellness, beauty, fitness)",
  "Retail, restaurant or food service",
  "Something else",
] as const;

export interface ContactFormData {
  name: string;
  businessName: string;
  email: string;
  phone: string;
  website: string;
  businessType: string;
  serviceInterest: string;
  problem: string;
  // Optional: the one task the team repeats by hand every day (the main ad message)
  repeatTask: string;
}

export const emptyContactForm: ContactFormData = {
  name: "",
  businessName: "",
  email: "",
  phone: "",
  website: "",
  businessType: "",
  serviceInterest: "",
  problem: "",
  repeatTask: "",
};

export const fieldLimits: Record<keyof ContactFormData, number> = {
  name: 120,
  businessName: 160,
  email: 254,
  phone: 40,
  website: 300,
  businessType: 80,
  serviceInterest: 80,
  problem: 4000,
  repeatTask: 1000,
};

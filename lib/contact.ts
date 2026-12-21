// Shared between the contact form and /api/contact so the options and the
// server-side validation can't drift apart.

export const serviceInterests = [
  "AI Consulting & Implementation",
  "AI Quick Start",
  "AI Tools, Plugins & Integrations",
  "AI Phone Receptionist",
  "Business Process Automation",
  "Customer & Sales Automation",
  "Website & Digital Solutions",
  "Not Sure — Need Guidance",
] as const;

// Labels used by earlier versions of the form. A visitor with an old copy of the
// page open can still submit, and the lead is recorded under the current label.
export const legacyServiceInterests: Record<string, (typeof serviceInterests)[number]> = {
  "AI Consulting or Training": "AI Consulting & Implementation",
  "Workflow Automation": "Business Process Automation",
  "Lead or Customer Automation": "Customer & Sales Automation",
  "Website or Digital Solution": "Website & Digital Solutions",
};

// Links such as /?service=ai-receptionist#contact preselect an interest
export const interestFromLink: Record<string, (typeof serviceInterests)[number]> = {
  "ai-receptionist": "AI Phone Receptionist",
  "ai-quick-start": "AI Quick Start",
};

export const businessTypes = [
  "Electrician",
  "HVAC / Heating & Cooling",
  "Plumber",
  "Roofer",
  "Landscaping / Lawn Care",
  "Cleaning Service",
  "Handyman",
  "Painter",
  "Concrete / Masonry",
  "Pest Control",
  "Tree Service",
  "Other Home or Trade Service",
  "Professional Services",
  "Retail",
  "Health & Wellness",
  "Real Estate",
  "Restaurant / Food Service",
  "Other",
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

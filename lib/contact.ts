// Shared between the contact form and /api/contact so the options and the
// server-side validation can't drift apart.

export const serviceInterests = [
  "AI Consulting or Training",
  "Workflow Automation",
  "Lead or Customer Automation",
  "Website or Digital Solution",
  "Not Sure — Need Guidance",
] as const;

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
};

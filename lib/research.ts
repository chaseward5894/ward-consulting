// The Goldman Sachs survey figures used on the site. Checked against the
// official report on 2026-12-21: 86% and 15% on page 4, 77% on page 20, and the
// sample on page 4 and on the Small Business AI Institute page.
//
// Rules: always name the survey population (10,000 Small Businesses alumni),
// never present these as all U.S. small businesses, and never imply that
// Goldman Sachs endorses, partners with or knows of Ward Consulting.

export const gsSource = {
  publisher: "Goldman Sachs",
  title: "The AI Economy Is a Small Business Economy",
  date: "October 2026",
  url: "https://www.goldmansachs.com/community-transformation/small-business-ai-institute",
  sample:
    "a survey of 2,473 Goldman Sachs 10,000 Small Businesses program alumni, conducted by Babson College, August 10–24, 2026",
};

export const gsStats = [
  { value: 86, label: "use AI in their business" },
  { value: 15, label: "have fully integrated AI into their core operations" },
  { value: 77, label: "say they'd benefit from more AI training and resources" },
] as const;

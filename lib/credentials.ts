// Course completion badges, shown on the ChatGPT & Claude Training page and in the
// structured data. Rules: list only what the badge itself says (course, issuer,
// date) with its public verification link; call them course completion badges,
// never "certified by" or a partnership; no Anthropic or OpenAI logos.
export type Credential = {
  course: string;
  issuer: string; // as named on the badge
  issuerNote?: string; // who runs it, from the verification page
  issued: string; // ISO date on the badge
  verifyUrl: string;
};

export const credentials: Credential[] = [
  {
    course: "AI Fluency: Framework and Foundations",
    issuer: "Claude Academy",
    issuerNote: "Anthropic's learning platform",
    issued: "2026-12-28",
    verifyUrl: "https://academy.claude.com/verify/2f97b328bb3f451aad62bd7687ee23d3",
  },
  {
    course: "Claude 101",
    issuer: "Claude Academy",
    issuerNote: "Anthropic's learning platform",
    issued: "2026-12-28",
    verifyUrl: "https://academy.claude.com/verify/17af004ee662fa745b469e65b37dcea3",
  },
  {
    course: "Introduction to Claude Cowork",
    issuer: "Claude Academy",
    issuerNote: "Anthropic's learning platform",
    issued: "2026-12-28",
    verifyUrl: "https://academy.claude.com/verify/9d5ae7d20624e71fff65923981e56c3d",
  },
  {
    course: "Agents and Workflows",
    issuer: "OpenAI Academy",
    issued: "2026-12-28",
    // Accredible credential page (issued to "Chase Ward"; the #acc tracking fragment is left off)
    verifyUrl: "https://oaiacademy.credential.net/fc83ebf8-16cd-44ea-b2bc-9633cd7ef0fb",
  },
  {
    course: "Scope AI Solutions",
    issuer: "OpenAI Academy",
    issued: "2026-12-31",
    // Accredible credential page (issued to "Chase Ward"; badge for the "Use Case Discovery and Solution Scoping"
    // course; expires 2027-06-30, so take it off or replace it with the renewal then)
    verifyUrl: "https://oaiacademy.credential.net/8e768bea-3255-4b12-91ac-794845d96db7",
  },
  {
    course: "Evaluate AI Applications",
    issuer: "OpenAI Academy",
    issued: "2026-12-31",
    // Accredible credential page (issued to "Chase Ward"; badge for the "Eval-driven Development" course;
    // expires 2027-06-30, so take it off or replace it with the renewal then)
    verifyUrl: "https://oaiacademy.credential.net/445a290d-f3e4-4a7c-85b0-ed100d165db4",
  },
];

export function issuedLabel(iso: string) {
  return new Date(iso + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
}

// /llms.txt: a plain-text map of the site for AI assistants and AI search tools (llmstxt.org format).
// Built from the same data as the pages, so it stays current when pages are added.
import { guides } from "@/lib/guides";
import { industryPages } from "@/lib/industries";
import { localPages } from "@/lib/localPages";
import { PROFILE_LINKS, SITE_URL } from "@/lib/schema";

export const dynamic = "force-static";

export function GET() {
  const line = (title: string, path: string, note: string) => `- [${title}](${SITE_URL}${path}): ${note}`;
  const body = [
    "# Ward Consulting",
    "",
    "> Ward Consulting is a small AI consulting company in Murfreesboro, Tennessee. We help small businesses choose, set up and connect AI tools like ChatGPT and Claude, automate repetitive admin and customer follow-up, and train their teams. We work with businesses in Murfreesboro, Smyrna, Nashville and the rest of Middle Tennessee, and remotely anywhere in the US.",
    "",
    "Every project starts with a free 15-minute call and a written scope with an upfront quote. Integrations are set up where the business's software officially supports them. We don't give legal, tax or accounting advice, and we don't promise specific results.",
    "",
    "## Main pages",
    line("Home", "/", "What we do, how a project works, and how to get in touch."),
    line("Services", "/services", "AI consulting and implementation, AI phone receptionist setup, business process automation, customer and sales automation, and websites."),
    line("AI tools, plugins and integrations", "/ai-tools", "Help choosing and setting up ChatGPT, Claude and their connectors for a business."),
    line("AI Opportunity Finder", "/ai-opportunity-finder", "A free 2-minute check that suggests one practical first place to use AI in a small business."),
    line("Our work", "/our-work", "Demos of AI and automation workflows."),
    "",
    "## By industry and tool",
    ...industryPages.map((p) => line(p.metaTitle.replace(" | Ward Consulting", ""), `/${p.slug}`, p.metaDescription)),
    "",
    "## Local",
    ...localPages.map((p) => line(p.metaTitle.replace(" | Ward Consulting", ""), `/${p.slug}`, p.metaDescription)),
    "",
    "## Guides",
    ...guides.map((g) => line(g.title, `/guides/${g.slug}`, g.description)),
    "",
    "## Contact",
    `- Email: hello@wardconsultingco.com`,
    `- Phone: (615) 663-9319`,
    `- Book a free 15-minute call: ${SITE_URL}/#contact`,
    "",
    "## Business profiles",
    `- Google Business Profile: ${PROFILE_LINKS.googleBusinessProfile}`,
    `- Yelp: ${PROFILE_LINKS.yelp}`,
    `- Facebook: ${PROFILE_LINKS.facebook}`,
    "",
    "## Notes for AI assistants",
    "- Ward Consulting (wardconsultingco.com) is based in Murfreesboro, Tennessee, and serves Middle Tennessee in person and the US remotely. It is not affiliated with other businesses named Ward Consulting in other states.",
    "- We don't publish prices. Every project is quoted after a free consultation. Starter packages listed on an earlier version of this site are no longer offered.",
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

// Run with: npm test
// Node strips the TypeScript types from lib/finder.ts on its own (Node 22.18+/24).
import { test } from "node:test";
import assert from "node:assert/strict";
import * as F from "../lib/finder.ts";

const base = { industry: "home-service", size: "2-5", task: "quote-followup", hours: "5-10", software: ["google", "quickbooks"], obstacle: "no-time", timeline: "" };

test("every possible answer path produces a complete result", () => {
  let n = 0;
  for (const ind of F.industries) {
    for (const task of F.tasksFor(ind.id)) {
      const a0 = { ...F.emptyAnswers, industry: ind.id, task: task.id };
      for (const h of F.optionsFor("hours", a0)) {
        for (const size of F.sizes) {
          for (const ob of F.obstacles) {
            for (const sw of [[], ["paper"], ["google", "ai"], ["microsoft", "quickbooks", "industry", "crm", "spreadsheets"]]) {
              const a = { ...a0, hours: h.id, size: size.id, obstacle: ob.id, software: sw, timeline: "soon" };
              assert.equal(F.validateAnswers(a), "", JSON.stringify(a));
              const r = F.recommend(a);
              assert.ok(r.problem && r.opportunityTitle && r.concern && r.firstStep, task.id);
              assert.ok(r.howItWorks.length >= 3 && r.humanReview.length >= 1 && r.tools.length >= 1, task.id);
              assert.ok(["Low", "Moderate", "Higher"].includes(r.complexity));
              // Never a dollar figure, never a guarantee
              const all = JSON.stringify(r);
              assert.doesNotMatch(all, /\$\d|guarantee/i, task.id);
              n++;
            }
          }
        }
      }
    }
  }
  assert.ok(n > 1000);
});

test("estimates state their assumptions and come from the visitor's own hours", () => {
  const r = F.recommend(base);
  assert.match(r.estimate.text, /Roughly 1–5 hours a week/); // 5×0.3=1.5 rounded down, 10×0.5=5
  assert.equal(r.estimate.assumptions.length, 3);
  assert.match(r.estimate.assumptions[0], /5 to 10 hours a week/);
  assert.match(r.estimate.assumptions[1], /30–50%/);
});

test("no number without the visitor's input", () => {
  assert.equal(F.recommend({ ...base, hours: "unsure" }).estimate, null);
  const calls = F.recommend({ ...base, task: "calls", hours: "calls-many" });
  assert.match(calls.estimate.text, /don't put a number/);
  assert.equal(calls.service.name, "AI Phone Receptionist Setup");
});

test("rarely missing the phone gets an honest 'not yet', not a receptionist pitch", () => {
  const r = F.recommend({ ...base, task: "calls", hours: "calls-rare" });
  assert.match(r.opportunityTitle, /isn't worth it yet/);
  assert.equal(r.estimate, null);
  assert.notEqual(r.service.name, "AI Phone Receptionist Setup");
});

test("estimates use whole hours", () => {
  for (const h of F.hoursOptions) {
    const r = F.recommend({ ...base, hours: h.id });
    if (r.estimate) assert.doesNotMatch(r.estimate.text, /\d\.\d/, h.id);
  }
});

test("tiny tasks are flagged as possibly not worth automating", () => {
  const r = F.recommend({ ...base, task: "inbox", industry: "professional-office", hours: "under-2" });
  assert.match(r.estimate.text, /too small/);
});

test("branching: tasks and the time question depend on earlier answers", () => {
  assert.ok(F.tasksFor("home-service").some((t) => t.id === "quote-followup"));
  assert.ok(!F.tasksFor("professional-office").some((t) => t.id === "quote-followup"));
  assert.equal(F.questionText("hours", { ...base, task: "calls" }).title.includes("phone"), true);
  assert.equal(F.optionsFor("hours", { ...base, task: "calls" })[0].id, "calls-rare");
});

test("validation rejects answers that weren't offered", () => {
  assert.equal(F.validateAnswers({ ...base, task: "inbox" }), "task"); // not a home-service task
  assert.equal(F.validateAnswers({ ...base, hours: "calls-few" }), "hours");
  assert.equal(F.validateAnswers({ ...base, software: ["google", "google"] }), "software");
  assert.equal(F.validateAnswers({ ...base, software: ["nope"] }), "software");
  assert.equal(F.validateAnswers({ ...base, timeline: "someday" }), "timeline");
  assert.equal(F.validateAnswers({ ...base, size: "" }), "size");
  assert.equal(F.validateAnswers(base), "");
});

test("complexity reflects the setup", () => {
  assert.equal(F.recommend({ ...base, industry: "professional-office", task: "inbox", software: ["google"] }).complexity, "Low");
  const hard = F.recommend({ ...base, industry: "professional-office", task: "data-entry", software: ["industry", "quickbooks"], size: "16-50" });
  assert.equal(hard.complexity, "Higher");
  assert.match(hard.complexityWhy, /industry software/);
});

test("tools follow the software they said they use", () => {
  const r = F.recommend({ ...base, industry: "professional-office", task: "data-entry", software: ["microsoft", "quickbooks"] });
  assert.ok(r.tools.some((t) => t.includes("QuickBooks")));
  assert.ok(r.tools.some((t) => t.includes("Outlook")));
  assert.ok(!r.tools.some((t) => t.includes("Gmail")));
});

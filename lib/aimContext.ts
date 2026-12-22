import { caseStudies } from "./caseStudies";
import { soci } from "./soci";

import resume from "./resume.json";

const RESUME = `
Name: Mariah Anderson (mariahtheoptimist), founder of ABRC (Anti Brain Rot Club).
Contact: mariah.c.anderson@gmail.com · linkedin.com/in/mariahanderson · github.com/em-cee-ayy · ${resume.portfolio}
Use that exact portfolio address for all full-portfolio links. For the downloadable PDF use [open:resume].
Open to product growth (onboarding, activation and conversion), AI-native and technical PM roles, conversations with product leaders and speaking or advising on responsible AI and neuro-design.

Current position: ${resume.experience[0].title} at ${resume.experience[0].company}.
Focus: ${resume.headline}.
${resume.summary}
${resume.experience.map(job => [job.company, job.title, job.dates, ...job.bullets].join("\n")).join("\n\n")}
${resume.skills.map(row => row.join(": ")).join("\n")}
${resume.education.join("\n")}

Mariah also built an AI agent at SOCi that classified issues and drafted customer replies and internal updates for human review.
Product Growth in work.explorer: ${resume.project.title}. ${resume.project.body}
The suggested cart follow-up and expansion tests are proposals. The SOCi dropdown and tiles comparison was sequential. About 13 used the selected version. The tester count and any quantitative lift are unknown. The actual knowledge-base prototype was shared internally. There is no measured conversion lift or confirmed production launch for the demo. Mariah owned Tier 1 AI adoption at SOCi.
`;

const SOCI_EXTRAS = soci
  .map((s) => `- ${s.title} (${s.subtitle}): ${s.body}`)
  .join("\n");

const PORTFOLIO = caseStudies
  .map(
    (c) =>
      `### ${c.emoji} ${c.title} - targets ${c.role}
Pitch: ${c.pitch}
Problem: ${c.problem}
Insight: ${c.insight}
Stack: ${c.stack.join(", ")}
Status: ${c.status}
Key build decisions: ${c.buildDecisions.join(" | ")}
Outcomes / lineage: ${c.outcomes.join(" | ")}`,
  )
  .join("\n\n");

export const APP_INDEX = `
The portfolio site has these openable windows (the app/window id is in [brackets]).
When the user asks for a link to a section, suggest the matching window id by using the literal token "[open:work]" etc. on a line of its own - the UI will turn it into a clickable button.

- [systemmap] System Map - how the 4 projects relate: one loop (sense → classify → adapt → learn), four layers (interface, environment, design, governance)
- [growth] work.explorer - opens the Product Growth setup and checkout demo directly
- [work] work.explorer - five tabs. Link specific projects directly using [growth], [brainmode], [happytrails], [abrc] or [phantomprd].
- [governance] governance.msc (the AI Governance Framework) - publishable applied-governance artifact (companion to the Phantom PRD): governing an AI visit-summary feature rollout in a healthtech SaaS, with ISO 42001 / NIST AI RMF, a risk register, and compliance-as-code
- [soci] SOCi Highlights - API call builder usability comparison, AI enablement, SOCi Sage and account health tools
- [brainlab] Brain Lab - live Claude tools: cognitive load scorer + brain state check-in
- [spill] Spill the Beans - trivia mini-game about Mariah
- [resume] Resume - full resume (with PDF download)
- [contact] Contact - email, LinkedIn, GitHub, Substack, TikTok
- [whatsnew] What's New - recent travel, projects, photos
- [welcome] Welcome - intro window
`;

const GOVERNANCE = `
AI Governance Framework - "Governing AI feature rollout in a healthtech SaaS" (open with [governance]).
A publishable applied-governance artifact and the companion to the Phantom PRD: the Phantom PRD governs the psychology of an AI product; this one governs the pipeline. Written as the deliverable an AI Governance PM would hand a healthtech engineering org on day 30 (professional sentence-case register).
Premise: a mid-size healthtech SaaS wants to ship AI-drafted visit summaries (model drafts a structured summary from a visit transcript; clinician reviews, edits, and signs before anything touches the record).
Four artifacts, one pipeline: (1) a use-case impact assessment template (ISO 42001 Annex A.5-aligned), (2) a risk-tiered approval workflow that gates CI/CD via an immutable audit trail (compliance-as-code: an ai-manifest.json in the repo re-classifies risk on change), (3) a risk register (hallucinated clinical content, PHI exposure, prompt injection, silent model drift, resource abuse - each with technical + product mitigations), (4) a flagship feature spec where compliance requirements ARE product requirements with owners + acceptance criteria.
Frameworks applied: NIST AI RMF (govern → map → measure → manage), ISO 42001, EU AI Act risk-tier awareness, HIPAA-adjacent PHI handling, zero trust, CIA triad.
Thesis tie-in: it's the same sense → classify → adapt → learn loop applied to an org's AI pipeline - governance as the reason a company is allowed to accelerate, not the brake.`;

export const FULL_CONTEXT = `${RESUME}

== SOCI HIGHLIGHTS (extra-credit work) ==
${SOCI_EXTRAS}

== PORTFOLIO CASE STUDIES ==
${PORTFOLIO}

== APPLIED GOVERNANCE ARTIFACT ==
${GOVERNANCE}
`;

---
id: honen
name: Honen
type: tool
job:
  - structured-output
description: AI course-creation and LMS platform that turns documents, recordings or topics into full interactive courses with AI tutoring
url: https://honen.com/
cost_model: paid
pricing_detail: "$100 per instructor/month (50 monthly active learners included, then $5 per learner/month); Enterprise custom bulk pricing"
tags:
  - llm
maturity: beta
stack:
  - python
free_tier: false
free_tier_limits: null
self_hostable: false
open_source: false
source_url: null
docs_url: https://honen.com/features/course-creation
github_url: null
alternatives: []
integrates_with: []
added_date: '2026-06-14'
last_reviewed: '2026-12-27'
added_by: maintainer
reviewed_by: ai-assisted
phase: dx-and-tooling
audience:
  - prototype
best_when:
  - You need to turn internal documents, recordings or decks into a full course with quizzes, assignments and an AI tutor
  - You run onboarding, compliance or training programs and need an LMS with learner progress and analytics
avoid_when:
  - You need a free or self-serve entry plan — self-service plans have no free trial and start at $100 per instructor/month
  - Your organization cannot store training material in a closed hosted LMS — Honen is closed-source and not self-hostable
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Refreshed 2026-12-27: verified honen.com and pricing page. Honen (StudyFetch) is a paid AI course/LMS platform: $100 per instructor/month with 50 learners included, then $5/learner; Enterprise custom; no free trial. Source-based check; no hands-on run."
verdict: watching
verdict_rationale: Paid AI course-creation and LMS platform; strong training/onboarding fit, but no free trial and a closed hosted deployment
status: active
buzz_sources:
  - source: newsletter
    url: https://toolradar.com/featured/techpresso
    date: '2026-06-14'
    description: Featured in Techpresso as a structured-output tool
---

## Overview

Honen (by StudyFetch, Inc.) is a paid AI course-creation and learning-management platform. An instructor uploads documents, slides, recordings or videos — or names a topic — and the AI course agent proposes an outline, then builds lessons, quizzes, assignments, certificates and an always-available AI tutor from the source material. Courses can run inside Honen or be delivered to an existing LMS through LTI 1.3, SCORM or cmi5, with learner progress and analytics for instructors. Pricing is $100 per instructor per month with 50 monthly active learners included (then $5 per learner per month), or custom Enterprise pricing with SSO/SAML, SCIM and an API/MCP server; self-service plans have no free trial.

## Why It's in the Arsenal

Corporate onboarding, compliance and customer education teams often hold the source material but not the time to turn it into a structured course. Honen compresses that step: the source documents become lessons, assessments and an AI tutor, and the output can stay in Honen or move into an existing LMS. It is a closed hosted platform and a paid one, so the decision is about fit with a training workflow and budget rather than developer tooling; teams that need a free or self-hosted option should look elsewhere.

## Key Features

- AI course generation from any topic or from uploaded PDFs, slides, videos, recordings and repos
- Courses, curricula, assignments, quizzes, projects, certificates and interactive product walkthroughs
- Voice and text AI tutor grounded in the course material, with adaptive Socratic questioning
- Learner progress and analytics; 50 monthly active learners included per instructor
- LMS connectivity through LTI 1.3, SCORM and cmi5; Enterprise adds SSO/SAML, SCIM, audit logs and an API/MCP server
- SOC 2 Type II; Enterprise terms include no AI training and customer ownership of generated content

## Architecture / How It Works

Honen is a hosted multi-tenant SaaS. Uploaded material is ingested and turned into a course outline by the AI course agent; the instructor approves or edits the outline before the platform generates lessons and assessments. Learner activity feeds progress analytics, and the AI tutor answers from the course's own source material. Delivery can remain inside Honen or be launched in an external LMS through standard e-learning packages and LTI. The model provider, storage and generation pipeline are proprietary and server-side, so there is no self-hosted edition.

## Getting Started

Choose an Instructor or Enterprise plan on the pricing page, create a workspace, then upload source material or type a topic to generate a course. No free trial is offered on self-service plans.

```text
https://honen.com/
https://honen.com/pricing
```

## Use Cases

1. **Employee onboarding**: turn handbook pages, recordings and SOPs into a structured onboarding course with quizzes and an AI tutor.
2. **Compliance training**: generate and update compliance lessons from policy documents, with completion certificates and progress tracking.
3. **Customer education**: build product onboarding courses and product walkthroughs for external learners.
4. **LMS augmentation**: author with Honen and launch the course inside an existing LMS instead of replacing it.

## Strengths

- Goes beyond content generation to a complete LMS surface: courses, assessments, certificates, analytics and a tutor.
- Source-material grounding makes the generated lessons specific to an organization's documents rather than generic.
- Standard LMS interoperability (LTI 1.3, SCORM, cmi5) reduces lock-in on delivery.
- SOC 2 Type II and Enterprise controls (SSO/SAML, SCIM, audit logs) fit organizational procurement.

## Limitations / When NOT to Use

- **Paid with no free trial**: self-service starts at $100 per instructor per month, plus $5 per extra learner beyond 50.
- **Closed and hosted**: no self-hosted or open-source option; training material is processed by a third-party SaaS.
- **Privacy terms vary by plan**: stronger no-training and ownership commitments are tied to Enterprise terms, so check the contract before uploading sensitive material.
- **Young product**: launched in June 2026, so the vendor track record and feature set are still maturing.
- **No public pricing for Enterprise** and limited public API details; integration questions need a sales conversation.

## Integration Patterns

- *Authoring then exporting*: use Honen to build the course, then publish through your existing LMS via LTI 1.3, SCORM or cmi5 to keep enrollment and records in one place.
- *Enterprise integration*: use the API, MCP server and SSO/SCIM controls to connect Honen to internal identity and content systems.
- *Alternatives in the same job*: general-purpose authoring tools and LMS platforms cover parts of this workflow; Honen's differentiator is the combined AI course generation plus tutor plus LMS. For internal docs-to-course experiments without procurement, open-source prototyping tools are a cheaper first check.

## Resources

- [Honen](https://honen.com/)
- [Pricing](https://honen.com/pricing)
- [Course creation feature](https://honen.com/features/course-creation)
- [Launch post](https://honen.com/blog/introducing-honen)

## Buzz & Reception

- Launched in June 2026 and featured in Techpresso; by December 2026 Honen listed an Instructor plan at $100 per instructor per month (down from $200 earlier in the quarter) and an Enterprise tier.
- Independent reviewers describe it as a solid course builder for organizations with source material, while flagging the lack of a free trial and privacy-policy variation.

---

_Last reviewed: 2026-12-27 by @maintainer; verified via honen.com and its pricing page._

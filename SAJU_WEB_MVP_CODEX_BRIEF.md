# Korean Saju Platform --- Web MVP Development Brief

**Status:** Ready for implementation\
**Source:** PRD v0.4\
**Primary goal:** Build the web-only MVP first. Do not build
Flutter/mobile yet.

## 1. Product Goal

Build a premium, English-first Korean Saju (Four Pillars / 사주팔자) web
experience for the U.S. market.

The MVP takes a user's birth information, calculates the Four Pillars
through a deterministic Saju engine, derives structured interpretation
facts, and uses an AI model only to compose a polished premium report.

The result is a finished report, **not an ongoing AI chat**.

The product should feel distinctly Korean and premium, with a refined
Korean manhwa/K-culture specialist character rather than a generic
Western astrology UI.

## 2. Non-Negotiable Privacy Requirement

**Personal reading data is ephemeral by default.**

Do not persist the following after the reading lifecycle: - name or
nickname - birth date - birth time - birthplace - raw Saju input -
generated personal report

Additional requirements: - Do not put personal reading data in Rails
logs. - Do not put it in analytics, APM, exception traces, or
background-job arguments. - Do not attach birth/report data to payment
metadata. - Do not send raw birth data to the LLM when structured
interpretation facts are sufficient. - Do not require an account for
MVP. - If temporary persistence becomes technically unavoidable, encrypt
it, use a short TTL, and delete it automatically. - Never use customer
reading data as benchmark/training data without explicit opt-in.

## 3. Technology

### Web / Backend

-   Ruby on Rails
-   Server-rendered HTML
-   Hotwire/Turbo where useful
-   Responsive/mobile-first UI
-   PostgreSQL for non-personal persistent application data

### Mobile

-   Do **not** build Flutter in this phase.
-   Keep service boundaries clean so a Flutter client can use the same
    backend later.

### Saju Engine

Use the `manseryeok` implementation/library identified in the reference
material for v1.

Important: isolate it behind a replaceable adapter.

Conceptual interface:

``` text
SajuEngine.calculate(normalized_birth_input)
  -> StandardChartJSON
```

Do not allow controllers, views, report code, or AI code to depend
directly on manseryeok-specific output.

### AI

Create a provider abstraction.

``` text
AIProvider.generate_report(
  structured_findings,
  report_schema,
  locale,
  model_policy
)
```

KIE AI may be evaluated as one provider. Keep direct official model APIs
replaceable/fallback options. API keys must exist server-side only.

## 4. Core Pipeline

``` text
Browser
  ↓
Rails Input Validation
  ↓
Birth Data Normalization
  ↓
SajuEngine Adapter
  ↓
manseryeok v1
  ↓
Standard Chart JSON
  ↓
Derived Myeongri Features
  ↓
Interpretation Rules
  ↓
Structured Findings
  ↓
AI Provider
  ↓
Report Validation
  ↓
Private One-Time Report View
  ↓
Dispose Personal Data
```

The LLM must **not** calculate the Four Pillars from raw birth data.

## 5. Calculation Requirements

The engine must eventually handle and test: - solar-term (절기)
boundaries - exact birth time - birthplace/time zone - historical
daylight-saving time where applicable - lunar calendar conversion - leap
months - hour pillar - births around the 子時/day boundary -
methodology-sensitive time adjustments

For MVP, choose one canonical calculation methodology and document it.
Do not expose confusing expert calculation switches to normal users.

## 6. Birth-Time Policy

The full paid MVP report requires a known birth time.

Rules: - Never substitute noon, midnight, or another arbitrary time. -
If birth time is unknown, do not sell the user a normal full report. -
Explain why birth time matters. - Provide guidance for checking family,
hospital, or official birth records. - A limited three-pillar report may
be considered later, but it is not required for the initial MVP.

## 7. Initial Pages

Implement: 1. Home 2. What Is Saju? 3. Why Birth Time Matters 4. Start
Reading 5. Review Input 6. Generating 7. Report 8. Privacy 9. Terms /
Disclaimer

Payment can be added after the internal/free end-to-end pipeline is
stable.

## 8. Home Page Direction

The home page should immediately communicate: - authentic Korean Four
Pillars experience - premium rather than novelty fortune telling - exact
birth information matters - personalized report - strong Korean visual
identity

Use a refined Korean romance-manhwa/webtoon-inspired specialist
character. Do not make the character childish, comedic, or mascot-like.

Keep the design ready for future specialist characters: - Saju -
Compatibility - Auspicious Dates - Naming

Do not implement those additional services yet.

## 9. Report Structure

Initial report schema:

1.  Character introduction
2.  Your Four Pillars at a glance
3.  Core nature / temperament
4.  Strengths and recurring tendencies
5.  Relationships/interpersonal tendencies where supported
6.  Work/talent/decision tendencies where supported
7.  Timing/life-cycle interpretation only where supported
8.  Balanced summary
9.  Cultural/traditional interpretation disclaimer

Do not make deterministic claims about health, death, legal outcomes, or
guaranteed financial outcomes.

## 10. Interpretation Architecture

Do not build the system as one giant prompt.

Create structured interpretation rules containing fields similar to:

``` text
id
methodology_version
conditions
interpretation
priority
exceptions
source_reference
review_status
confidence
```

The pipeline should first produce machine-readable `StructuredFindings`.

The AI receives those findings and turns them into good English prose.

This allows us to improve or replace the knowledge system without
rewriting the UI.

## 11. Benchmarking

Before public launch, create at least 20 benchmark charts and expand
over time.

Include: - ordinary cases - solar-term boundary cases - 23:00--01:00
cases - lunar/leap-month cases - DST cases - multiple U.S. time zones -
international births - cases affected by time adjustment

Do not assume manseryeok is correct merely because the output looks
plausible.

Every generated chart should expose in development: - engine version -
methodology version - normalized input - calculated pillars -
calculation trace where possible

Do not expose the debug trace publicly in production.

## 12. Persistent Database Data

Allowed: - interpretation rules - methodology versions - engine
configuration - prompt versions - model/provider configuration
references - synthetic/approved benchmark cases - non-identifying
aggregate metrics - minimum payment transaction/status records when
payment is introduced

Not allowed by default: - customer birth information - customer
personalized reports - customer Saju history

## 13. Security Requirements

Before production: - HTTPS only - Rails CSRF protection - secure
cookies - Content Security Policy - secrets outside source control -
parameter filtering/redaction - dependency/security scanning - verify
production logs do not contain reading inputs - verify error monitoring
does not capture reading inputs - server-side AI/API credentials only

## 14. SEO

Public educational content must be server-rendered and crawlable.

Initial SEO concepts: - Korean Saju - Four Pillars - Korean fortune
reading - What is Saju? - Why birth time matters in Four Pillars - Five
Elements

Personalized report URLs must never be indexed.

## 15. Implementation Order

Work vertically and keep the app runnable after each milestone.

### Milestone 1 --- Rails Foundation

-   Create Rails application.
-   Configure PostgreSQL.
-   Add responsive base layout.
-   Create public pages.
-   Add automated tests.

### Milestone 2 --- Reading Input

-   Birth form.
-   Validation.
-   Birth-time required.
-   Birthplace input.
-   Review screen.
-   Ensure sensitive parameters are filtered from logs.

### Milestone 3 --- Saju Engine

-   Implement `SajuEngine` interface.
-   Add manseryeok adapter.
-   Normalize output to internal Standard Chart JSON.
-   Add development-only debug output.
-   Add initial benchmark tests.

### Milestone 4 --- Interpretation

-   Define structured rule schema.
-   Add a small initial rule set.
-   Produce StructuredFindings without AI.

### Milestone 5 --- AI Report

-   Implement AI provider interface.
-   Add one provider adapter.
-   Feed only structured findings.
-   Generate one English report.
-   Add report validation/guardrails.

### Milestone 6 --- Ephemeral Report Delivery

-   Render the report.
-   Ensure personal data/report is not written to persistent DB.
-   Verify logs and error paths.
-   Add browser print/save support where practical.

### Milestone 7 --- Character / Premium UI

-   Integrate first specialist character.
-   Refine typography, layout, transitions, report presentation.
-   Maintain fast mobile web performance.

### Milestone 8 --- QA

-   Expand benchmark cases.
-   Test privacy/no-retention.
-   Test boundary inputs.
-   Test responsive layouts.
-   Test SEO.
-   Conduct a small closed beta.

### Milestone 9 --- Payment

Only after the complete free/internal pipeline is stable: - integrate
payment provider - keep card data out of our server - never put
birth/report data in payment metadata - generate report after confirmed
payment

## 16. Definition of Done for First Working Prototype

The first prototype is complete when:

-   A user can enter valid birth date, exact time, and birthplace.
-   Rails normalizes the input.
-   The request passes through `SajuEngine`.
-   manseryeok produces the Four Pillars.
-   Output is converted to our own Standard Chart JSON.
-   A small interpretation layer produces StructuredFindings.
-   An AI provider turns those findings into an English report.
-   The report renders correctly on desktop and mobile web.
-   No customer birth information or generated report is persistently
    stored.
-   Sensitive data is absent from application logs.
-   The app has automated tests for the critical calculation/privacy
    path.

## 17. Coding Rules

-   Prefer simple Rails conventions over unnecessary architecture.
-   Do not introduce React/Next.js unless a concrete requirement
    appears.
-   Do not build Flutter yet.
-   Do not build compatibility/date-selection/naming yet.
-   Do not build user accounts/history yet.
-   Do not persist personal Saju data for convenience.
-   Keep Saju engine and AI provider replaceable.
-   Add tests alongside calculation/privacy code.
-   Document assumptions instead of silently guessing.
-   If a Saju calculation rule is uncertain, flag it as a methodology
    decision rather than inventing behavior.

## 18. Reference Material

-   https://min-inter.co.kr/data-analysis/saju-palja-four-pillars-destiny
-   https://min-inter.co.kr/wiki/saju-app-development-api-cost-vibe-coding-privacy-security
-   https://min-inter.co.kr/link/kie-ai-api

Use these as implementation/research references. Do not blindly copy
their product design or assume every calculation choice is
authoritative.

## 19. Instruction to Coding Agent

Start implementation now with **Milestone 1**, then continue through the
milestones in order.

Do not wait for approval after every small coding step. Make reasonable
implementation decisions consistent with this document, keep the project
runnable, run tests after meaningful changes, and document any blocking
methodology decision that cannot safely be inferred.

Prioritize, in this order:

**calculation correctness → privacy → report quality → usable web UX →
visual polish → payment → future mobile expansion.**

# Risk-Based Test Strategy & Prioritisation Framework

## 1. Purpose & Context
When onboarding onto an existing portfolio of applications with limited or uneven test coverage, automating everything equally wastes engineering time and creates brittle suites. This document outlines the pragmatic, risk-based methodology used to prioritise automation versus manual exploratory testing.

## 2. Risk Scoring Matrix
Each user journey or service endpoint is scored across two dimensions (1–5 scale):
- **Business Impact (1–5):** Revenue loss, regulatory/security exposure, or customer churn if broken.
- **Failure Likelihood (1–5):** Code churn rate, third-party dependencies, historical escape frequency, and architectural complexity.

| Priority Tier | Risk Score | Execution Strategy | CI/CD Gate |
| :--- | :--- | :--- | :--- |
| **P0 (Critical)** | 20–25 | Automated UI + API happy path & negative guards (`@smoke`) | Blocking on every PR |
| **P1 (High)** | 12–19 | Automated API contract + targeted UI flows (`@regression`) | Blocking on merge to `main` |
| **P2 (Medium)** | 6–11 | API-level verification + nightly UI regression | Scheduled nightly run |
| **P3 (Low)** | 1–5 | Risk-based manual exploratory charter; do not automate | Release sign-off checklist |

## 3. Anti-Flakiness & Reliability Standards
1. **Deterministic Selectors:** Strictly use `data-test` attributes or accessible ARIA roles; CSS/XPath chains are prohibited.
2. **Zero Hardcoded Waits:** `page.waitForTimeout()` is banned in favour of Playwright's auto-retrying web-first assertions (`expect(locator).toHaveText(...)`).
3. **Test Independence:** Every API and UI test creates or isolates its own state and cleans up after execution so parallel sharding never collides.
4. **Negative Verification:** Critical checks verify failure modes (e.g., locked-out users, invalid auth tokens returning `403`, deleted records returning `404`) so broken guards cannot pass silently.

## 4. Test Management & Traceability (Jira / Xray)
- Test titles carry explicit priority tags (`P0`, `P1`, `P2`) and execution tags (`@smoke`, `@regression`).
- CI outputs standard JUnit XML (`test-results/junit-xray.xml`) ready for direct import into Jira/Xray test executions.

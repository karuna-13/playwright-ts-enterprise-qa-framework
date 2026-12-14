# Playwright + TypeScript Enterprise QA Automation Framework

A pragmatic, risk-based end-to-end UI, REST API, and WCAG 2.1 AA accessibility automation framework built with **Playwright** and **TypeScript**. Designed to demonstrate senior-level test architecture, CI/CD sharding, anti-flakiness patterns, and Jira/Xray traceability for existing web applications.

---

## Architectural Highlights

- **Layered Test Pyramid Coverage:**
  - **UI E2E (`tests/e2e`):** Critical customer revenue and authentication journeys modeled via clean Page Objects (`src/pages`) and custom Playwright fixtures (`src/fixtures`).
  - **REST API (`tests/api`):** Typed HTTP service client (`src/api/BookingClient.ts`) verifying full CRUD lifecycles, token authentication, negative authorization (`403`), and state teardown (`404`).
  - **Accessibility (`tests/accessibility`):** Automated WCAG 2.1 AA compliance gates powered by `@axe-core/playwright`.
- **Zero-Flake Engineering:**
  - Web-first auto-retrying assertions (`expect(locator)`), zero arbitrary sleeps, and `data-test` selector encapsulation.
  - Failure diagnostics enabled via `trace: 'retain-on-failure'`, screenshots, and video capture on CI retries.
- **Production-Ready GitHub Actions CI/CD (`.github/workflows/ci-quality-gate.yml`):**
  - Enforces static TypeScript type-checking (`tsc --noEmit`) before spinning up browser workers.
  - Parallel test execution across **sharded CI matrices**, merging blob reports into a unified HTML artifact and exporting **JUnit XML** for Jira/Xray ingestion.
  - Supports PR smoke gates (`@smoke`), full regression (`@regression`), and scheduled nightly health checks.
- **Risk-Based Test Strategy (`docs/RISK_BASED_TEST_STRATEGY.md`):**
  - Documents how journeys are triaged across P0–P3 tiers and when to choose manual exploratory testing over automation.

---

## Project Structure

```text
├── .github/workflows/
│   └── ci-quality-gate.yml       # Typecheck, sharded Playwright runs, merged HTML & JUnit artifacts
├── docs/
│   └── RISK_BASED_TEST_STRATEGY.md # Risk scoring matrix, anti-flake rules & Xray integration guide
├── src/
│   ├── api/
│   │   └── BookingClient.ts      # Typed REST API client with auth & CRUD methods
│   ├── fixtures/
│   │   └── testFixtures.ts       # Dependency injection for Page Objects & API clients
│   ├── pages/
│   │   ├── BasePage.ts           # Shared navigation and resilient data-test locators
│   │   ├── LoginPage.ts          # Authentication page model
│   │   ├── InventoryPage.ts      # Product catalogue & sorting page model
│   │   └── CheckoutPage.ts       # Checkout & order confirmation page model
│   └── utils/
│       └── testData.ts           # Environment-backed test credentials & customer fixtures
├── tests/
│   ├── accessibility/
│   │   └── wcag.a11y.spec.ts     # Automated WCAG 2.1 AA audits
│   ├── api/
│   │   └── booking.api.spec.ts   # REST API contract, auth & negative security tests
│   └── e2e/
│       ├── auth.spec.ts          # P1 login, lockout & negative credential guards
│       └── checkout.spec.ts      # P0 purchase flow & P2 sorting verification
├── playwright.config.ts          # Cross-browser config, retries, tracing & JUnit/Blob reporters
├── tsconfig.json                 # Strict TypeScript configuration with path aliases
└── package.json                  # Scripts for smoke, regression, API, and a11y execution
```

---

## Quick Start

### 1. Prerequisites
- **Node.js** v20+
- **npm** v10+

### 2. Installation
```bash
npm install
npx playwright install --with-deps
cp .env.example .env
```

### 3. Running Tests
```bash
# Run full suite across all configured browsers
npm test

# Run fast PR smoke gate
npm run test:smoke

# Run REST API tests only
npm run test:api

# Run WCAG 2.1 AA accessibility checks
npm run test:a11y

# Open interactive HTML test report
npm run report
```

---

## AI-Assisted Engineering Governance
This framework was developed using **AI-assisted workflows** (Claude Code / GitHub Copilot) for boilerplate acceleration, with every generated selector, assertion, type definition, and CI workflow manually reviewed against strict engineering and security standards:
- No hardcoded secrets (all credentials loaded via environment variables).
- Strict TypeScript (`"strict": true`) enforced in CI.
- Explicit negative assertions to ensure tests fail reliably when application guards break.

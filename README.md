# Playwright Automation

JavaScript Playwright examples and page-object tests for browser automation.

## TypeScript framework

The separate TypeScript framework lives in
[`typescript-framework/`](./typescript-framework/README.md); it is kept
alongside this existing JavaScript project.

Install its dependencies and Chromium, then run its tests from that directory:

```bash
cd typescript-framework
npm install
npx playwright install chromium
npx playwright test
```

Its custom HTML reports are written to `typescript-framework/tta-report/`.

## Requirements

- Node.js 20.9 or newer
- npm 10 or newer

## Setup

Run the setup script:

```bash
./setup.sh
```

It installs npm dependencies and Playwright browsers, creates `.env` from
`.env.example` if needed, and prepares runtime output directories. Add any
local test credentials to `.env`; never commit real credentials.

## Project layout

```text
playwright.config.js  # Playwright configuration and browser settings
src/
├── fixtures/         # Shared Playwright fixtures
├── pages/            # Page objects
├── testdata/         # Test data and credential helpers
└── tests/            # Browser and API test specs
```

## Environment

The configuration reads these variables from `.env` or the shell:

| Variable | Purpose | Default |
| --- | --- | --- |
| `BASE_URL` | Base URL for browser tests | `https://www.demoblaze.com` |
| `DEMOBLAZE_USERNAME` | DemoBlaze login username | Empty |
| `DEMOBLAZE_PASSWORD` | DemoBlaze login password | Empty |
| `API_BASE_URL` | Base URL used by API examples | `https://jsonplaceholder.typicode.com` |
| `LOG_LEVEL` | Logging verbosity | `info` |

The DemoBlaze login test is skipped when its credentials are not configured.
Keep `.env` local and use `.env.example` as the safe template.

## Run tests

```bash
npm test                 # Run the suite
npm run test:chromium     # Run on Chromium
npm run test:headed       # Run Chromium with a visible browser
npm run test:ui           # Open Playwright UI mode
npm run test:debug        # Run with the Playwright debugger
```

Run a specific spec or test folder:

```bash
npx playwright test --config=playwright.config.js src/tests/Pomtest.spec.js --project=chromium
npx playwright test --config=playwright.config.js src/tests/APITests.spec.js --reporter=line
npx playwright test --config=playwright.config.js src/tests/talenzap_admin_tests --reporter=line
```

## Reports and checks

Playwright writes its HTML report to `playwright-report/`. Open the latest
report with:

```bash
npm run report
```

On failure, traces, screenshots, and videos are saved under `test-results/`.
Local runs use headed Chromium at 1920 × 1080; CI runs headless, retries
failures, and uses one worker.

Run the static checks with:

```bash
npm run lint
npm run format:check
```

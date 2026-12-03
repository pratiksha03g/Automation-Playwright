# AdvPlaywrightFramework

Playwright Test automation project using TypeScript, page objects, and a custom
HTML reporter.

## Requirements

- Node.js (LTS recommended)
- npm
- Playwright Chromium browser

## Setup

Install the project dependencies and browser:

```bash
npm install
npx playwright install chromium
```

Create a `.env` file in the project root for environment configuration. The
file is ignored by Git; do not commit credentials or other secrets.

```dotenv
TTA_ENV=qa
BASE_URL=https://app.thetestingacademy.com/
QA_BASE_URL=https://app.thetestingacademy.com/
STG_BASE_URL=https://stage.thetestingacademy.com/
PROD_BASE_URL=https://app.thetestingacademy.com/
DEV_BASE_URL=http://localhost:3000/
API_BASE_URL=https://restful-booker.herokuapp.com/
LOG_LEVEL=info
TEST_ENV=QA
TEST_AUTHOR=Your Name
USERNAME=your-test-user
PASSWORD=your-test-password
```

`BASE_URL`, when set, takes precedence over `TTA_ENV`. If it is unset, `TTA_ENV`
selects the URL from the corresponding `*_BASE_URL` variable. Supported values
include `qa`, `stg`/`stage`, `prod`, `dev`/`local`, and `api`.

## Running tests

Run the complete suite:

```bash
npx playwright test
```

Run a specific test file:

```bash
npx playwright test src/tests/Login.spec.ts
```

The configured Chromium project opens a visible browser at a 1920 × 1080
viewport. Screenshots, videos, and traces are captured for test results.

## Reports

The run uses both Playwright's HTML reporter and the custom TTA reporter:

- Custom HTML report: `tta-report/report_<run-id>.html`
- Playwright HTML report: `playwright-report/`

Open the latest Playwright HTML report with:

```bash
npx playwright show-report
```

The custom reporter also records per-run status snapshots under
`reports/runs/`. These generated report files are excluded from Git.

## Project layout

```text
src/
├── api/          API clients
├── config/       Environment and framework configuration
├── fixtures/     Reusable Playwright fixtures
├── pages/        Page objects and shared page behavior
├── testdata/     Test data
├── tests/        Playwright test cases
└── utils/        Shared utilities and the custom reporter
docs/             Project documentation
rules/            Framework rules
.github/          GitHub configuration and workflows
playwright.config.ts
tsconfig.json
```

## Current example test

`src/tests/Login.spec.ts` demonstrates the page-object flow: open the login
page, log in, and verify the products page title.

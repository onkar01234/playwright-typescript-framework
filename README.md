# Playwright TypeScript Automation Framework

A reusable end-to-end and API test automation framework built using **Playwright, TypeScript, and Node.js**.

## Features

- Page Object Model (POM)
- Reusable custom UI fixtures
- Reusable API fixtures
- API helper and assertion utilities
- Environment configuration (QA, Staging, Production)
- Data-driven testing using JSON
- Smoke and Regression test support
- Reusable Logger utility
- Screenshots, videos, and traces on failure
- HTML test reports
- Cross-browser testing (Chromium, Firefox, WebKit)
- TypeScript type checking
- GitHub Actions CI/CD integration

## Tech Stack

- Playwright
- TypeScript
- Node.js
- npm
- dotenv
- Git and GitHub
- GitHub Actions

## Project Structure

```text
playwright-typescript-framework/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── fixtures/
│   ├── BaseTest.ts
│   └── ApiTest.ts
├── pages/
│   └── GooglePage.ts
├── test-data/
├── tests/
│   ├── api/
│   ├── example.spec.ts
│   └── regression.spec.ts
├── utils/
│   ├── api/
│   │   ├── ApiHelper.ts
│   │   └── ApiAssertions.ts
│   └── logger.ts
├── .env.example
├── .env.qa
├── .env.staging
├── .env.production
├── playwright.config.ts
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## Installation

Clone the repository:

```bash
git clone https://github.com/onkar01234/playwright-typescript-framework.git
cd playwright-typescript-framework
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Environment Configuration

The framework supports QA, Staging, and Production environments.

Create environment files using `.env.example` as a template.

Configure these variables:

```env
BASE_URL=https://example.com
API_BASE_URL=https://api.example.com
API_TOKEN=
```

Use your own environment URLs and credentials. Never commit actual secrets.

## Run Tests

Run all tests:

```bash
npm test
```

Run tests on individual browsers:

```bash
npm run test:chromium
npm run test:firefox
npm run test:webkit
```

Run smoke tests:

```bash
npm run test:smoke
```

Run regression tests:

```bash
npm run test:regression
```

Run API tests:

```bash
npx playwright test tests/api/
```

## Environment-Based Execution

Run tests against QA:

```bash
npm run test:qa
```

Run tests against Staging:

```bash
npm run test:staging
```

Run tests against Production:

```bash
npm run test:production
```

Smoke and regression scripts are also available for each environment.

## TypeScript Validation

Check TypeScript files for compilation errors:

```bash
npx tsc --noEmit
```

## API Framework

The reusable API framework includes:

- `fixtures/ApiTest.ts` – API request context and helper fixtures.
- `utils/api/ApiHelper.ts` – reusable GET, POST, PUT, and DELETE methods.
- `utils/api/ApiAssertions.ts` – reusable API response assertions.

Use the API fixture when creating your own API tests.

## HTML Report

Generate the HTML report automatically after test execution.

Open the report:

```bash
npm run test:report
```

## CI/CD Integration

GitHub Actions is configured to run the Playwright regression test workflow on pushes and pull requests targeting the `main` branch.

Test reports and results are uploaded as workflow artifacts.

## Author

Playwright TypeScript Automation Framework
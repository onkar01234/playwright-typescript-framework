# Playwright TypeScript Automation Framework

An end-to-end test automation framework built using **Playwright** and **TypeScript**.

## Features

- Page Object Model (POM)
- Custom Playwright Fixtures
- Environment configuration (QA, Staging, Production)
- Data-driven testing using JSON
- Smoke and Regression testing
- Reusable Logger utility
- Screenshots, videos and traces on failure
- HTML test reports
- Cross-browser testing (Chromium, Firefox, WebKit)
- GitHub Actions CI/CD integration

## Tech Stack

- Playwright
- TypeScript
- Node.js
- npm
- Git and GitHub
- GitHub Actions

## Project Structure

```text
├── .github/workflows/
├── fixtures/
├── pages/
├── test-data/
├── tests/
├── utils/
├── .env.qa
├── .env.staging
├── .env.production
├── playwright.config.ts
├── package.json
└── tsconfig.json
```

## Installation

Clone the repository:

```bash
git clone https://github.com/onkar01234/playwright-typescript-framework.git
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Run Tests

Run all tests:

```bash
npx playwright test
```

Run Chromium tests:

```bash
npx playwright test --project=chromium
```

Run smoke tests:

```bash
npx playwright test --grep "@smoke"
```

Run regression tests:

```bash
npx playwright test --grep "@regression"
```

## Environment Configuration

The framework supports QA, Staging and Production environments.

Example for QA in PowerShell:

```powershell
$env:ENV="qa"
npx playwright test
```

## HTML Report

View the Playwright HTML report:

```bash
npx playwright show-report
```

## CI/CD Integration

GitHub Actions automatically runs the regression test suite when code is pushed to the main branch or a pull request is created.

## Author

Playwright TypeScript Automation Framework


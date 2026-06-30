# Playwright E2E Automation Framework

[![Playwright Tests](../../actions/workflows/playwright.yml/badge.svg)](../../actions/workflows/playwright.yml)

An end-to-end UI test automation framework built with [Playwright](https://playwright.dev/),
demonstrating the **Page Object Model (POM)**, cross-browser execution, and **CI integration
with GitHub Actions**. The suite automates the public [SauceDemo](https://www.saucedemo.com)
e-commerce demo application.

## Features

- **Page Object Model** – clean separation of test logic and page locators (`pages/`).
- **Cross-browser** – runs on Chromium, Firefox, and WebKit.
- **Full E2E coverage** – authentication, cart management, and a complete checkout flow.
- **CI/CD** – GitHub Actions runs the suite headlessly on every push and pull request,
  uploading an HTML report as a build artifact.
- **Failure diagnostics** – automatic screenshots, video, and trace capture on failure.

## Test coverage

| Area        | Scenarios |
|-------------|-----------|
| **Login**   | valid login, locked-out user, invalid password, empty credentials |
| **Cart**    | add single/multiple items, cart badge count, cart page contents |
| **Checkout**| full purchase flow from login to order confirmation |

## Project structure

```
playwright-e2e-framework/
├── pages/                  # Page Object Model classes
│   ├── LoginPage.js
│   ├── InventoryPage.js
│   ├── CartPage.js
│   └── CheckoutPage.js
├── tests/                  # Test specs
│   ├── login.spec.js
│   ├── cart.spec.js
│   └── checkout.spec.js
├── .github/workflows/      # GitHub Actions CI pipeline
│   └── playwright.yml
├── playwright.config.js
└── package.json
```

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Install Playwright browsers
npx playwright install

# 3. Run the full suite (headless)
npm test

# Run with the browser visible
npm run test:headed

# Open the interactive UI mode
npm run test:ui

# View the HTML report after a run
npm run report
```

## Tech stack

**Playwright · JavaScript · Node.js · GitHub Actions · Page Object Model**

## Author

**Sparsh Gupta** — QA Engineer / SDET
[LinkedIn](https://www.linkedin.com/in/sparshguptaa/)

## License

MIT

# E-commerce QA Automation Suite

[![Playwright Tests](https://github.com/Khay-muel/ecommerce-qa-automation/actions/workflows/playwright.yml/badge.svg)](https://github.com/Khay-muel/ecommerce-qa-automation/actions/workflows/playwright.yml)

An end-to-end web application testing project built with **Playwright and JavaScript**, using the SauceDemo e-commerce application as the test environment.

This project demonstrates practical QA automation skills through functional testing of authentication, product inventory, sorting, shopping cart operations, checkout workflows, and session management.

## Project Overview

The objective of this project is to design, implement, and execute automated test cases that validate essential e-commerce application workflows.

The automation suite uses Playwright Test to interact with the application, perform user actions, and verify expected outcomes through assertions.

## Technologies Used

- **Programming Language:** JavaScript
- **Automation Framework:** Playwright
- **Test Environment:** SauceDemo
- **Runtime:** Node.js
- **Browsers:** Chromium, Firefox, WebKit
- **Version Control:** Git and GitHub
- **CI/CD:** GitHub Actions

## Test Coverage

The project contains 22 automated test cases across five functional areas.

| Functional Area | Test Cases | Coverage |
|-----------------|------------|----------|
| Login and Authentication | 5 | Valid login, invalid credentials, empty fields, locked-out account |
| Product Inventory and Sorting | 5 | Inventory loading, alphabetical sorting, price sorting |
| Shopping Cart | 5 | Adding products, cart contents, removing products, empty cart |
| Checkout | 5 | Form validation, customer information, order overview, price calculation, purchase confirmation |
| Navigation and Session Management | 2 | Logout and restricted inventory access |
| **Total** | **22** | **Complete planned test suite** |

## Project Structure

```text
ecommerce-qa-automation/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
|
├── helpers/
│   └── auth.js
│
├── test-documentation/
│   ├── test-plan.md
│   └── test-cases.md
│
├── tests/
│   ├── login.spec.js
│   ├── inventory.spec.js
│   ├── cart.spec.js
│   ├── checkout.spec.js
│   └── navigation.spec.js
│
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.js
└── README.md
```

## Getting Started

### Prerequisites

Install the following before running the project:

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Khay-muel/ecommerce-qa-automation.git
```

### 2. Navigate into the project directory

```bash
cd ecommerce-qa-automation
```

### 3. Install dependencies

```bash
npm install
```

### 4. Install Playwright browsers

```bash
npx playwright install
```

## Running the Tests

### Run the complete test suite

```bash
npm test
```

### Run tests in a specific browser

Chromium:

```bash
npm run test:chromium
```

Firefox:

```bash
npm run test:firefox
```

WebKit:

```bash
npm run test:webkit
```

### Run tests in headed mode

```bash
npm run test:headed
```

### View the HTML test report

```bash
npm run report
```

## Test Execution Results

The complete suite was executed locally on all three Playwright browser engines, and every test passed.

| Browser  | Engine  | Tests | Result    |
|----------|---------|-------|-----------|
| Chromium | Blink   | 22    | 22 passed |
| Firefox  | Gecko   | 22    | 22 passed |
| WebKit   | WebKit  | 22    | 22 passed |

**Latest verified result: 22 of 22 tests passed in Chromium, Firefox, and WebKit (December 2026).**

The GitHub Actions workflow also completed successfully on the latest push.

## Test Documentation

Additional project documentation is available in the `test-documentation` directory:

- `test-plan.md`: Testing objectives, scope, approach, environment, risks, and deliverables.
- `test-cases.md`: Functional test scenarios and recorded execution results.

## Continuous Integration

A GitHub Actions workflow runs the Playwright test suite automatically on every push and pull request. It installs dependencies and Playwright browsers, executes the tests, and uploads the HTML test report as a downloadable artifact.

The workflow is located in:

`.github/workflows/playwright.yml`

The current build status is shown by the badge at the top of this README. Run history is available on the [Actions page](https://github.com/Khay-muel/ecommerce-qa-automation/actions).

## Future Improvements

Potential areas for further development include:

- Expanded negative and edge-case testing.
- Improved test reporting and execution evidence.
- Additional reusable test utilities and fixtures.
- Enhanced CI/CD reporting.

## Repository

GitHub: https://github.com/Khay-muel/ecommerce-qa-automation

## Author

**Kemuel Chime**

QA Automation | Software Testing | JavaScript | Playwright

This project was developed as part of a practical QA automation portfolio to demonstrate hands-on experience in test planning, test case design, automated functional testing, debugging, documentation, and version control.
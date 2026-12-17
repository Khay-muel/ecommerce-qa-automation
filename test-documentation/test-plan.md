# Test Plan: E-commerce Web Application

## 1. Project Overview

This project focuses on testing the functionality, usability and reliability of the SauceDemo e-commerce web application using manual testing and automated browser testing with Playwright and JavaScript.

The objective is to identify functional defects, validate important user journeys and demonstrate a structured software quality assurance process.

## 2. Test Objectives

- Verify that users can log in and log out successfully.
- Validate product listings and sorting functionality.
- Verify adding and removing products from the shopping cart.
- Test the checkout process from beginning to completion.
- Identify and document reproducible defects.
- Automate critical user journeys using Playwright.

## 3. Scope of Testing

### In Scope

- User authentication
- Product inventory and sorting
- Shopping cart functionality
- Checkout form validation
- Order overview and completion
- Logout functionality
- Basic user interface validation
- Cross-browser automated testing

### Out of Scope

- Payment gateway integration
- Backend database testing
- Security penetration testing
- Load and performance testing
- Third-party integrations

## 4. Test Environment

| Component | Configuration |
|-----------|---------------|
| Application | SauceDemo |
| Application URL | https://www.saucedemo.com/ |
| Automation Tool | Playwright |
| Programming Language | JavaScript |
| Runtime | Node.js |
| IDE | Visual Studio Code |
| Version Control | Git and GitHub |
| Browsers | Chromium, Firefox and WebKit |
| Operating System | Windows |

## 5. Testing Approach

The project will use a combination of:

- Manual functional testing
- Positive and negative testing
- End-to-end testing
- Boundary and input validation testing
- UI testing
- Automated regression testing

## 6. Entry Criteria

- Application is accessible.
- Test environment is configured.
- Playwright is installed.
- Test scenarios have been identified.

## 7. Exit Criteria

- All planned test cases have been executed.
- Critical automated tests have been completed.
- Test failures have been investigated.
- Reproducible defects have been documented.
- A test execution summary has been prepared.

## 8. Risks and Assumptions

- The demo application may change without notice.
- Browser behaviour may differ across supported engines.
- Network interruptions may affect test execution.
- Test accounts and application data are assumed to remain available.
- Only observed and reproducible issues will be reported as defects.

## 9. Initial Manual Exploration

An initial exploratory session was completed.

| Scenario | Observation |
|----------|-------------|
| Successful login | Passed |
| Complete purchase journey | Passed |
| Unexpected behaviour | None observed during initial exploration |

This is an initial observation, not a substitute for the full planned test execution.

## 10. Deliverables

- Test plan
- Detailed test cases
- Playwright automated test scripts
- Bug reports
- Test execution summary
- GitHub repository and CI workflow
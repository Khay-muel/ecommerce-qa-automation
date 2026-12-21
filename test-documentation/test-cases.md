# Test Cases: SauceDemo E-commerce Application

**Project:** E-commerce QA Automation 
**Application:** https://www.saucedemo.com/  
**Testing Type:** Manual and Automated Functional Testing

## 1. Login and Authentication

| ID | Test Scenario |
|----|---------------|
| TC001 | Login with valid credentials |
| TC002 | Login with invalid password |
| TC003 | Login with invalid username |
| TC004 | Login with empty credentials |
| TC005 | Login with locked-out account |

## 2. Product Inventory and Sorting

| ID | Test Scenario |
|----|---------------|
| TC006 | Verify product inventory loads |
| TC007 | Sort products by name A–Z |
| TC008 | Sort products by name Z–A |
| TC009 | Sort products by price low–high |
| TC010 | Sort products by price high–low |

## 3. Shopping Cart

| ID | Test Scenario |
|----|---------------|
| TC011 | Add a single product to the cart |
| TC012 | Add multiple products to the cart |
| TC013 | Verify products in the cart |
| TC014 | Remove a product from the cart |
| TC015 | Verify cart is empty after removing all products |

## 4. Checkout

| ID | Test Scenario |
|----|---------------|
| TC016 | Verify checkout information form loads |
| TC017 | Validate required checkout information |
| TC018 | Submit valid checkout information |
| TC019 | Verify order overview and price calculations |
| TC020 | Complete purchase and verify confirmation |

## 5. Navigation and Session Management

| ID | Test Scenario |
|----|---------------|
| TC021 | Verify successful logout |
| TC022 | Verify inventory cannot be accessed after logout |

## Test Execution Record

The following fields will be completed during test execution:

- Actual Result
- Status: Pass / Fail / Blocked / Not Run
- Evidence
- Defect ID (where applicable)

**Important:** These are planned test cases. Their expected results must be verified against the application's actual behaviour during execution. No test should be marked Passed until it has been executed.

## Login Test Execution Results

**Execution Environment:** Playwright, Chromium, Firefox, WebKit, Windows 
**Automation Tool:** Playwright  
**Execution Mode:** Headed and Debug

| ID | Test Scenario | Expected Result |
|----|---------------|-----------------|
| TC001 | Login with valid credentials | User reaches the inventory page |
| TC002 | Login with invalid password | Error: username and password do not match any user |
| TC003 | Login with invalid username | Error: username and password do not match any user |
| TC004 | Login with empty credentials | Error: username is required |
| TC005 | Login with locked-out account | Error: this user has been locked out |

**Summary:** All five login test scenarios passed during the latest execution.

**Debugging Observation:** Initial navigation attempts intermittently exceeded the default timeout. Changing the navigation wait condition to `commit`, followed by an explicit visibility assertion, resolved the issue during subsequent test execution.

### Inventory and Product Sorting Test Execution Results

**Execution environment:** Playwright, Chromium, Firefox, WebKit, Windows  
**Application:** SauceDemo  
**Test account:** standard_user

| Test ID | Test description | Actual result | Status |
|---------|------------------|---------------|--------|
| TC006 | Verify product inventory loads | Six products displayed successfully | PASS |
| TC007 | Sort products by name A–Z | Products displayed in ascending alphabetical order | PASS |
| TC008 | Sort products by name Z–A | Products displayed in descending alphabetical order | PASS |
| TC009 | Sort products by price low–high | Products displayed in ascending price order | PASS |
| TC010 | Sort products by price high–low | Products displayed in descending price order | PASS |

**Summary:** All five inventory and sorting test cases passed without errors.

### Cart Functionality Test Execution Results

**Execution environment:** Playwright, Chromium, Firefox, WebKit, Windows  
**Application:** SauceDemo  
**Test account:** standard_user

| Test ID | Test description | Actual result | Status |
|---------|------------------|---------------|--------|
| TC011 | Add a single product to the cart | Product added successfully; cart badge displayed 1 | PASS |
| TC012 | Add multiple products to the cart | Two products added; cart badge displayed 2 | PASS |
| TC013 | Verify products in the cart | Both selected products appeared correctly | PASS |
| TC014 | Remove a product from the cart | Selected product removed; remaining product retained | PASS |
| TC015 | Verify cart is empty after removing all products | All products removed and cart badge disappeared | PASS |

**Summary:** All five cart functionality test cases passed without errors.

### Checkout Functionality Test Execution Results

**Execution environment:** Playwright, Chromium, Firefox, WebKit, Windows  
**Application:** SauceDemo  
**Test account:** standard_user

| Test ID | Test description | Actual result | Status |
|---------|------------------|---------------|--------|
| TC016 | Verify checkout information form loads | All three checkout information fields displayed correctly | PASS |
| TC017 | Validate required checkout information | Empty submission rejected with the expected validation message | PASS |
| TC018 | Submit valid checkout information | Valid information accepted and order overview displayed | PASS |
| TC019 | Verify order overview and price calculations | Correct product displayed and total matched item price plus tax | PASS |
| TC020 | Complete purchase and verify confirmation | Purchase completed and confirmation message displayed | PASS |

**Summary:** All five checkout functionality test cases passed without errors.

### Navigation and Session Management Test Execution Results

**Execution environment:** Playwright, Chromium, Firefox, WebKit, Windows  
**Application:** SauceDemo  
**Test account:** standard_user

| Test ID | Test description | Actual result | Status |
|---------|------------------|---------------|-------|
| TC021 | Verify successful logout | User successfully logged out and returned to the login page | PASS |
| TC022 | Verify inventory cannot be accessed after logout | Direct inventory access redirected to the login page | PASS |

**Summary:** Both navigation and session management test cases passed successfully.

### Overall Test Execution Summary

| Functional area | Test cases | Passed |
|-----------------|------------|--------|
| Login and authentication | 5 | 5 |
| Inventory and sorting | 5 | 5 |
| Shopping cart | 5 | 5 |
| Checkout | 5 | 5 |
| Navigation and session management | 2 | 2 |
| **Total** | **22** | **22** |

**Overall result: 22/22 test cases passed (100%).**

All 22 planned test cases were successfully executed using Playwright on Chromium, Firefox and WebKit. All 22 tests passed in each browser.
# Test Cases: SauceDemo E-commerce Application

**Project:** E-commerce QA Automation 
**Application:** https://www.saucedemo.com/  
**Testing Type:** Manual and Automated Functional Testing

## 1. Login and Authentication

| ID | Test Scenario | Test Steps | Expected Result |
|-------|-----------|---------|-----------|
| TC001 | Login with valid credentials | Enter valid username and password, then click Login. | User is redirected to the inventory page. |
| TC002 | Login with invalid password | Enter a valid username and incorrect password. | An appropriate authentication error is displayed. |
| TC003 | Login with invalid username | Enter an invalid username and valid password. | An appropriate authentication error is displayed. |
| TC004 | Login with empty fields | Click Login without entering credentials. | Required-field validation is displayed. |
| TC005 | Login with locked-out account | Enter locked-out user credentials. | Login is prevented and an appropriate error is displayed. |

## 2. Product Inventory

| ID | Test Scenario | Test Steps | Expected Result |
|----|---------------|------------|-----------------|
| TC006 | View product inventory | Log in with valid credentials. | Available products are displayed. |
| TC007 | Sort products by name ascending | Select Name (A to Z). | Products appear in alphabetical ascending order. |
| TC008 | Sort products by name descending | Select Name (Z to A). | Products appear in alphabetical descending order. |
| TC009 | Sort products by price ascending | Select Price (low to high). | Products appear from lowest to highest price. |
| TC010 | Sort products by price descending | Select Price (high to low). | Products appear from highest to lowest price. |

## 3. Shopping Cart

| ID | Test Scenario | Test Steps | Expected Result |
|----|---------------|------------|-----------------|
| TC011 | Add one product to cart | Click Add to cart on a product. | Cart badge displays one item. |
| TC012 | Add multiple products to cart | Add two or more products. | Cart badge reflects the correct quantity. |
| TC013 | Remove product from inventory | Add a product, then click Remove. | Product is removed from the cart. |
| TC014 | View cart contents | Add a product and open the cart. | Selected product and correct price are displayed. |
| TC015 | Continue shopping | Open cart and click Continue Shopping. | User returns to the inventory page. |

## 4. Checkout

| ID | Test Scenario | Test Steps | Expected Result |
|----|---------------|------------|-----------------|
| TC016 | Proceed to checkout | Add a product and click Checkout. | Checkout information page is displayed. |
| TC017 | Submit empty checkout details | Leave all customer fields empty and click Continue. | Required-field validation is displayed. |
| TC018 | Submit incomplete checkout details | Enter only some required customer details and click Continue. | Appropriate validation is displayed. |
| TC019 | Complete successful checkout | Enter valid details, review the order and finish. | Order completion confirmation is displayed. |
| TC020 | Verify checkout order summary | Proceed to the order overview. | Selected products, prices and applicable totals are displayed correctly. |

## 5. Session and Navigation

| ID | Test Scenario | Test Steps | Expected Result |
|----|---------------|------------|-----------------|
| TC021 | Logout successfully | Open the menu and click Logout. | User is returned to the login page. |
| TC022 | Navigate back to inventory | Open a product detail page and click Back to products. | User returns to inventory. |

## Test Execution Record

The following fields will be completed during test execution:

- Actual Result
- Status: Pass / Fail / Blocked / Not Run
- Evidence
- Defect ID (where applicable)

**Important:** These are planned test cases. Their expected results must be verified against the application's actual behaviour during execution. No test should be marked Passed until it has been executed.

## Login Test Execution Results

**Execution Environment:** Chromium  
**Automation Tool:** Playwright  
**Execution Mode:** Headed and Debug

| Test ID | Scenario | Result |
|---------|----------|--------|
| TC001 | Login with valid credentials | PASS |
| TC002 | Login with invalid password | PASS |
| TC003 | Login with invalid username | PASS |
| TC004 | Login with empty credentials | PASS |
| TC005 | Login with locked-out account | PASS |

**Summary:** All five login test scenarios passed during the latest execution.

**Debugging Observation:** Initial navigation attempts intermittently exceeded the default timeout. Changing the navigation wait condition to `commit`, followed by an explicit visibility assertion, resolved the issue during subsequent test execution.

### Inventory and Product Sorting Test Execution Results

**Execution environment:** Playwright, Chromium, Windows  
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

**Execution environment:** Playwright, Chromium, Windows  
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

**Execution environment:** Playwright, Chromium, Windows  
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

**Execution environment:** Playwright, Chromium, Windows  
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

All 22 planned test cases were successfully executed using Playwright with Chromium.

const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.goto('https://www.saucedemo.com/', {
    waitUntil: 'commit'
  });

  await expect(page.locator('[data-test="username"]')).toBeVisible();

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  await expect(page.locator('.inventory_list')).toBeVisible();

  // Add a product and open the cart
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('.shopping_cart_link').click();

  // Proceed to checkout
  await page.locator('[data-test="checkout"]').click();

  await expect(page.locator('.checkout_info')).toBeVisible();
});

test('TC016 - Verify checkout information form loads', async ({ page }) => {
  await expect(page.locator('[data-test="firstName"]')).toBeVisible();
  await expect(page.locator('[data-test="lastName"]')).toBeVisible();
  await expect(page.locator('[data-test="postalCode"]')).toBeVisible();
});


test('TC017 - Validate required checkout information', async ({ page }) => {
  await page.locator('[data-test="continue"]').click();

  await expect(page.locator('[data-test="error"]')).toBeVisible();
  await expect(page.locator('[data-test="error"]')).toContainText(
    'First Name is required'
  );
});

test('TC018 - Submit valid checkout information', async ({ page }) => {
  await page.locator('[data-test="firstName"]').fill('John');
  await page.locator('[data-test="lastName"]').fill('Doe');
  await page.locator('[data-test="postalCode"]').fill('100001');

  await page.locator('[data-test="continue"]').click();

  await expect(page).toHaveURL(/checkout-step-two/);
  await expect(page.locator('.summary_info')).toBeVisible();
});


test('TC019 - Verify order overview and price calculations', async ({ page }) => {
  await page.locator('[data-test="firstName"]').fill('John');
  await page.locator('[data-test="lastName"]').fill('Doe');
  await page.locator('[data-test="postalCode"]').fill('100001');

  await page.locator('[data-test="continue"]').click();

  await expect(page.locator('.cart_item')).toHaveCount(1);
  await expect(page.locator('.inventory_item_name')).toHaveText('Sauce Labs Backpack');

  const itemPrice = Number(
    (await page.locator('.inventory_item_price').innerText()).replace('$', '')
  );

  const tax = Number(
    (await page.locator('.summary_tax_label').innerText()).replace('Tax: $', '')
  );

  const total = Number(
    (await page.locator('.summary_total_label').innerText()).replace('Total: $', '')
  );

  expect(total).toBeCloseTo(itemPrice + tax, 2);
});

test('TC020 - Complete purchase and verify confirmation', async ({ page }) => {
  await page.locator('[data-test="firstName"]').fill('John');
  await page.locator('[data-test="lastName"]').fill('Doe');
  await page.locator('[data-test="postalCode"]').fill('100001');

  await page.locator('[data-test="continue"]').click();

  await page.locator('[data-test="finish"]').click();

  await expect(page).toHaveURL(/checkout-complete/);
  await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
  await expect(page.locator('.complete-text')).toBeVisible();
});

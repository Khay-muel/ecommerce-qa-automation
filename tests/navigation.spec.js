
const { test, expect } = require('@playwright/test');
const { loginAsStandardUser } = require('../helpers/auth');

test.beforeEach(async ({ page }) => {
  await loginAsStandardUser(page);
});

test('TC021 - Verify successful logout', async ({ page }) => {
  await page.locator('#react-burger-menu-btn').click();

  await expect(page.locator('#logout_sidebar_link')).toBeVisible();

  await page.locator('#logout_sidebar_link').click();

  await expect(page).toHaveURL('https://www.saucedemo.com/');
  await expect(page.locator('[data-test="login-button"]')).toBeVisible();
});

test('TC022 - Verify inventory cannot be accessed after logout', async ({ page }) => {
  await page.locator('#react-burger-menu-btn').click();
  await page.locator('#logout_sidebar_link').click();

  await expect(page.locator('[data-test="login-button"]')).toBeVisible();

  await page.goto('https://www.saucedemo.com/inventory.html', {
    waitUntil: 'commit'
  });

  await expect(page.locator('[data-test="login-button"]')).toBeVisible();
  await expect(page.locator('[data-test="username"]')).toBeVisible();
});

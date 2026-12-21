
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

const {test, expect} = require('@playwright/test');

test('TC001 - Login with valid credentials', async ({ page }) => {
    // open SauceDemo website
  await page.goto('https://www.saucedemo.com/', { waitUntil: 'commit'});
  
  // enter username  
  await page.locator('[data-test="username"]').fill( 'standard_user');

  // enter password
  await page.locator('[data-test="password"]').fill('secret_sauce');

  // click login button
  await page.locator('[data-test="login-button"]').click();

  //verify successfull login
  await expect(page).toHaveURL(/inventory/);

  //verify that the inventory page is displayed
    await expect(page.locator('.inventory_list')).toBeVisible();
});


test('TC002 - Login with invalid password', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/', {
    waitUntil: 'commit'
  });

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('wrong_password');
  await page.locator('[data-test="login-button"]').click();

  await expect(page.locator('[data-test="error"]')).toBeVisible();
});

test('TC003 - Login with invalid username', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/', {
    waitUntil: 'commit'
  });

  await page.locator('[data-test="username"]').fill('wrong_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  await expect(page.locator('[data-test="error"]')).toBeVisible();
});

test('TC004 - Login with empty credentials', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/', {
    waitUntil: 'commit'
  });

  await page.locator('[data-test="login-button"]').click();

  await expect(page.locator('[data-test="error"]')).toBeVisible();
});

test('TC005 - Login with locked-out account', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/', {
    waitUntil: 'commit'
  });

  await page.locator('[data-test="username"]').fill('locked_out_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  await expect(page.locator('[data-test="error"]')).toBeVisible();
});

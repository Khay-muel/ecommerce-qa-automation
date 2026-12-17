const {test, expect} = require('@playwright/test');

test('TC001 - Login with valid credentials', async ({ page }) => {
    // open SauceDemo website
  await page.goto('https://www.saucedemo.com/', { waitUntil: 'domcontentloaded'});
  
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
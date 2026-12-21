const { test, expect } = require('@playwright/test');
const { loginAsStandardUser } = require('../helpers/auth');

test.beforeEach(async ({ page }) => {
  await loginAsStandardUser(page);
});

test('TC006 - Verify product inventory loads', async ({ page }) => {
  //locate all inventory items
  const products = page.locator('.inventory_item');

  //Verify products are displayed
    await expect(products).toHaveCount(6);

    //verify inventory heading
    await expect(page.locator('.title')).toHaveText('Products');
});


test('TC007 - Sort products by name A to Z', async ({ page }) => {
  const sortDropdown = page.locator('[data-test="product-sort-container"]');

  await sortDropdown.selectOption('az');

  const productNames = await page.locator('.inventory_item_name').allTextContents();
  const expectedNames = [...productNames].sort((a, b) => a.localeCompare(b));

  expect(productNames).toEqual(expectedNames);
});

test('TC008 - Sort products by name Z to A', async ({ page }) => {
  const sortDropdown = page.locator('[data-test="product-sort-container"]');

  await sortDropdown.selectOption('za');

  const productNames = await page.locator('.inventory_item_name').allTextContents();
  const expectedNames = [...productNames].sort((a, b) => b.localeCompare(a));

  expect(productNames).toEqual(expectedNames);
});

test('TC009 - Sort products by price low to high', async ({ page }) => {
  const sortDropdown = page.locator('[data-test="product-sort-container"]');

  await sortDropdown.selectOption('lohi');

  const displayedPrices = await page.locator('.inventory_item_price').allTextContents();
  const prices = displayedPrices.map(price => Number(price.replace('$', '')));
  const expectedPrices = [...prices].sort((a, b) => a - b);

  expect(prices).toEqual(expectedPrices);
});

test('TC010 - Sort products by price high to low', async ({ page }) => {
  const sortDropdown = page.locator('[data-test="product-sort-container"]');

  await sortDropdown.selectOption('hilo');

  const displayedPrices = await page.locator('.inventory_item_price').allTextContents();
  const prices = displayedPrices.map(price => Number(price.replace('$', '')));
  const expectedPrices = [...prices].sort((a, b) => b - a);

  expect(prices).toEqual(expectedPrices);
});

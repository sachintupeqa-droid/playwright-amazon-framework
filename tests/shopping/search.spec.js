const { test, expect } = require('@playwright/test');
const { amazonLogin } = require('../../utils/authUtil');
const HomePage = require('../../pages/HomePage');

test('Search product with autosuggestion', async ({ page }) => {
  await amazonLogin(page);
  const home = new HomePage(page);
  await home.searchProduct('iphone');
  await expect(page).toHaveURL(/iphone/);
});
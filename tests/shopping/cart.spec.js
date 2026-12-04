const { test, expect } = require('@playwright/test');
const { amazonLogin } = require('../../utils/authUtil');
const ProductPage = require('../../pages/ProductPage');
const CartPage = require('../../pages/CartPage');

test('Add to cart and open cart', async ({ page }) => {
  await amazonLogin(page);
  await page.fill('#twotabsearchtextbox', 'laptop');
  await page.keyboard.press('Enter');
  await page.locator('h2 a').first().click();

  const product = new ProductPage(page);
  await product.addProductToCart();

  const cart = new CartPage(page);
  await cart.openCart();
  await expect(page).toHaveURL(/cart/);
});
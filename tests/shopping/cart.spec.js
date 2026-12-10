const { test, expect } = require('@playwright/test');
const { amazonLogin } = require('../../utils/authUtil');
const ProductPage = require('../../pages/ProductPage');
const CartPage = require('../../pages/CartPage');

test('Add to cart and open cart', async ({ page }) => {
  await amazonLogin(page);
  await page.fill('#twotabsearchtextbox', 'laptop');
  await page.keyboard.press('Enter');

  const firstResult = page
  .locator('[data-component-type="s-search-result"]:not(:has(h2[aria-label^="Sponsored"]))')
  .locator('a:has(h2)')
  .first();
  await expect(firstResult).toBeVisible({timeout:15000});

  const [productPage] = await Promise.all([
        page.context().waitForEvent('page'),
        firstResult.click(),
    ]);
  await productPage.waitForLoadState('domcontentloaded');

  const product = new ProductPage(productPage);
  await product.addProductToCart();
  await expect(productPage.locator('#nav-cart-count')).not.toHaveText('0');

  const cart = new CartPage(productPage);
  await cart.openCart();
  await expect(page).toHaveURL(/cart/);
});
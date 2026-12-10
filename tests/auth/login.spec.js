const { test, expect } = require('@playwright/test');
const { amazonLogin } = require('../../utils/authUtil');

test('Verify User Amazon Login', async ({ page }) => {
  await amazonLogin(page);
    await page.pause();
  await expect(page).toHaveURL(/amazon.in/);
  await expect(
  page.getByText('Hello, Sachin', { exact: false })
).toBeVisible();
});
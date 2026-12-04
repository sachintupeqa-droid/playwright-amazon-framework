const { test, expect } = require('@playwright/test');

test('Mouse and Keyboard actions', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
  await page.locator('#field1').fill('Hello');
  await page.keyboard.press('Control+A');
  await page.keyboard.press('Control+C');
  await page.locator('#field2').click();
  await page.keyboard.press('Control+V');
  await expect(page.locator('#field2')).toHaveValue('Hello');
});
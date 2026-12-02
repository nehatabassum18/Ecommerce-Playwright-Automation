const { test, expect } = require('@playwright/test');

test('Verify Practice Software Testing application', async ({ page }) => {

    await page.goto('https://practicesoftwaretesting.com/');

    await expect(page).toHaveTitle(/Practice Software Testing/i);

});
import { test, expect } from '@playwright/test';

test('Font Size Change', async ({ page }) => {

    // Search for wolf
    await page.goto('/');

    const searchBox = page.locator('#search_query');

    await searchBox.fill('wolf');

    await searchBox.press('Enter');

    await page.waitForLoadState('networkidle');

    // Use first search result title for measurement
    const firstResult = page.locator('.toplink').first();

    await expect(firstResult).toBeVisible();

    // Capture original font size
    const originalFontSize = await firstResult.evaluate(
        element => getComputedStyle(element).fontSize
    );

    // Open settings
    await page.locator('#dropdown-settings-button').click();

    // Increase font size
    await page.locator('#font-plus').click();

    await page.waitForTimeout(500);

    const largerFontSize = await firstResult.evaluate(
        element => getComputedStyle(element).fontSize
    );

    // Verify font increased
    expect(parseFloat(largerFontSize))
        .toBeGreaterThan(parseFloat(originalFontSize));

    // Decrease font size twice
    await page.locator('#font-minus').click();

    await page.waitForTimeout(250);

    await page.locator('#font-minus').click();

    await page.waitForTimeout(500);

    const smallerFontSize = await firstResult.evaluate(
        element => getComputedStyle(element).fontSize
    );

    // Verify font became smaller than the size after increasing
    expect(parseFloat(smallerFontSize))
        .toBeLessThan(parseFloat(largerFontSize));

    console.log(`Original: ${originalFontSize}`);
    console.log(`After Increase: ${largerFontSize}`);
    console.log(`After Double Decrease: ${smallerFontSize}`);
});
import { test, expect } from '@playwright/test';

test('TS-027 Search Response Time', async ({ page }) => {

    await page.goto('/');

    const searchBox = page.locator('#search_query');

    await expect(searchBox)
        .toBeVisible();

    // Start timing
    const startTime = Date.now();

    await searchBox.fill('wolf');

    await searchBox.press('Enter');

    // Wait for first result
    const firstResult =
        page.locator('.toplink').first();

    await expect(firstResult)
        .toBeVisible();

    // Stop timing
    const responseTime =
        Date.now() - startTime;

    console.log(
        `Search Response Time: ${responseTime} ms`
    );

    // Verify results returned
    const resultCount =
        await page.locator('.toplink').count();

    expect(resultCount)
        .toBeGreaterThan(0);

    // Performance threshold
    expect(responseTime)
        .toBeLessThan(5000);

});
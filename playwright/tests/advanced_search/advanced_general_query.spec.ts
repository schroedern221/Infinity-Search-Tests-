import { test, expect } from '@playwright/test';

test('TS-017 General Query Search', async ({ page }) => {

    // Initial search to reveal Advanced Search
    await page.goto('/');

    const searchBox = page.locator('#search_query');

    await searchBox.fill('wolf');

    await searchBox.press('Enter');

    await page.waitForLoadState('networkidle');

    // Open Advanced Search
    const advancedButton =
        page.locator('#advanced_search_button');

    await expect(advancedButton)
        .toBeVisible();

    await advancedButton.click();

    // Populate General Query field
    const generalQuery =
        page.locator('#group-words-0');

    await expect(generalQuery)
        .toBeVisible();

    await generalQuery.fill('gray wolf');

    // Submit Advanced Search
    await page.keyboard.press('Enter');

    await page.waitForLoadState('networkidle');

    // Verify results returned
    const results =
        page.locator('.toplink');

    await expect(results.first())
        .toBeVisible();

    const resultCount =
        await results.count();

    expect(resultCount)
        .toBeGreaterThan(0);

    // Verify first result contains meaningful text
    const firstResultText =
        await results.first().textContent();

    expect(firstResultText)
        .not.toBeNull();

    console.log(`Results found: ${resultCount}`);
    console.log(`First Result: ${firstResultText}`);
});
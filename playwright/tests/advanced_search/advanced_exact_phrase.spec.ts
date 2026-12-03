import { test, expect } from '@playwright/test';

test('TS-018 Exact Phrase Search', async ({ page }) => {

    // Navigate to home page
    await page.goto('/');

    // Perform initial search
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

    // Enter exact phrase
    const exactPhrase =
        page.locator('#group-words-1');

    await expect(exactPhrase)
        .toBeVisible();

    await exactPhrase.fill('gray wolf');

    // Submit advanced search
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

    console.log(`Results found: ${resultCount}`);
});
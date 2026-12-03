import { test, expect } from '@playwright/test';

test('TS-019 Any Of These Words', async ({ page }) => {

    // Initial search so Advanced Search appears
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

    // Enter multiple words
    const anyWords =
        page.locator('#group-words-2');

    await expect(anyWords)
        .toBeVisible();

    await anyWords.fill('wolf dog');

    // Submit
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
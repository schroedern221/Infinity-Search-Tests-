import { test, expect } from '@playwright/test';

test('TS-020 None Of These Words', async ({ page }) => {

    // Initial search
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

    // Exclude Wikipedia
    const excludeWords =
        page.locator('#group-words-3');

    await expect(excludeWords)
        .toBeVisible();

    await excludeWords.fill('wikipedia');

    // Submit search
    await page.keyboard.press('Enter');

    await page.waitForLoadState('networkidle');

    // Verify results exist
    const results =
        page.locator('.toplink');

    await expect(results.first())
        .toBeVisible();

    const resultCount =
        await results.count();

    expect(resultCount)
        .toBeGreaterThan(0);

    // Verify returned results do not contain excluded word
    for (let i = 0; i < resultCount; i++) {

        const resultText =
            await results.nth(i).textContent();

        console.log(`Result ${i + 1}: ${resultText}`);

        expect(
            resultText?.toLowerCase() ?? ''
        ).not.toContain('wikipedia');
    }

});
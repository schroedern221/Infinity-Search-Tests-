import { test, expect } from '@playwright/test';

test('Blacklist Domain', async ({ page }) => {

    // Navigate to Infinity Search
    await page.goto('/');

    // Perform an initial search
    const searchBox = page.locator('#search_query');

    await searchBox.fill('wolf');
    await searchBox.press('Enter');

    await page.waitForLoadState('networkidle');

    // Open settings
    await page.locator('#dropdown-settings-button').click();

    // Open Advanced Settings
    await page.getByRole('link', {
        name: 'advanced'
    }).click();

    await expect(page).toHaveURL(/advanced_settings/);

    // Add Wikipedia to blacklist
    const blacklistTextArea = page.locator(
        '#id-blacklist-textarea'
    );

    await blacklistTextArea.fill('wikipedia.org');

    // Apply blacklist
    await page.getByRole('button', {
        name: 'Apply'
    }).nth(1).click();

    await page.waitForTimeout(1000);

    // Return to search page
    await page.goto('/');

    // Search again
    await searchBox.fill('wolf');
    await searchBox.press('Enter');

    await page.waitForLoadState('networkidle');

    // Verify no Wikipedia result titles appear
    const results = page.locator('.toplink');

    const resultCount = await results.count();

    expect(resultCount).toBeGreaterThan(0);

    for (let i = 0; i < resultCount; i++) {

        const resultText =
            await results.nth(i).textContent();

        console.log(`Result ${i + 1}: ${resultText}`);

        expect(
            resultText?.toLowerCase() ?? ''
        ).not.toContain('wikipedia');
    }

});
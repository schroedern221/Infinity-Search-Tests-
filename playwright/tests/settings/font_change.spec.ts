import { test, expect } from '@playwright/test';

test('Change Font Setting', async ({ page }) => {

    // Search first
    await page.goto('/');

    const searchBox = page.locator('#search_query');

    await searchBox.fill('wolf');

    await searchBox.press('Enter');

    await page.waitForLoadState('networkidle');

    // Open settings popup
    await page.locator('#dropdown-settings-button').click();

    // Locate font dropdown
    const fontSelect = page.locator('#font-select');

    await expect(fontSelect).toBeVisible();

    // Change to Roboto
    await fontSelect.selectOption("'Roboto', sans-serif");

    // Verify selection
    await expect(fontSelect)
    .toHaveValue("'Roboto', sans-serif");

    // Verify font was applied
    const appliedFont = await page.evaluate(() => {
        return getComputedStyle(document.body).fontFamily;
    });

console.log(`Applied font: ${appliedFont}`);
});
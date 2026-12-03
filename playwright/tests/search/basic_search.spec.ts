import { test, expect } from '@playwright/test';

test('TS-001 Basic Search Flow', async ({ page }) => {

    await page.goto('/');

    const searchBox = page.locator('#search_query');

    await expect(searchBox).toBeVisible();

    await searchBox.fill('wolf');

    await searchBox.press('Enter');

    await page.waitForLoadState('networkidle');

    // Verify first result title exists
    const firstResult = page.locator('.toplink').first();

    await expect(firstResult).toBeVisible();

    // Verify description exists
    const firstDescription = page.locator('.desc').first();

    await expect(firstDescription).toBeVisible();

    // Verify title has text
    const resultText = await firstResult.textContent();

    expect(resultText).not.toBeNull();
    expect(resultText?.trim().length).toBeGreaterThan(0);
});
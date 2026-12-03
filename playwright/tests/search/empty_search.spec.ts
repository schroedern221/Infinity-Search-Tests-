import { test, expect } from '@playwright/test';

test('TS-021 Empty Search Query', async ({ page }) => {

    await page.goto('/');

    const searchBox = page.locator('#search_query');

    await expect(searchBox).toBeVisible();

    // Ensure field is empty
    await searchBox.clear();

    // Attempt search
    await searchBox.press('Enter');

    // Verify search box still exists
    await expect(searchBox).toBeVisible();

    // Verify user remains on home page
    await expect(page).toHaveURL(/127\.0\.0\.1:5000/);
});
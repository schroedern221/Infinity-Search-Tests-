import { test, expect } from '@playwright/test';

test('Image Search Results', async ({ page }) => {

    // Navigate to home page
    await page.goto('/');

    // Search for a term
    const searchBox = page.locator('#search_query');

    await expect(searchBox).toBeVisible();

    await searchBox.fill('wolf');

    await searchBox.press('Enter');

    // Navigate to Images
    await page.getByText('Images').click();

    // Wait for images to load
    await page.waitForLoadState('networkidle');

    // Get image results
    const imageResults = page.locator('img');

    // Verify at least one image exists
    await expect(imageResults.first()).toBeVisible();

    // Verify image count is greater than 0
    const imageCount = await imageResults.count();

    expect(imageCount).toBeGreaterThan(0);

    console.log(`Found ${imageCount} image results`);
});
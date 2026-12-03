import { test, expect } from '@playwright/test';

test('TS-008 Video Search Integration', async ({ page }) => {

    await page.goto('/');

    const searchBox = page.locator('#search_query');

    await searchBox.fill('wolf');

    await searchBox.press('Enter');

    // Locate YouTube Results link
    const youtubeLink = page.locator(
        'a[name="external_link_3"]'
    );

    await expect(youtubeLink).toBeVisible();

    // Verify href exists
    const href = await youtubeLink.getAttribute('href');

    expect(href).not.toBeNull();

    // Verify search term is passed
    expect(href).toContain('wolf');

    // Verify YouTube integration
    expect(href).toContain('youtube.com/results');

    console.log(`Youtube URL: ${href}`);
});
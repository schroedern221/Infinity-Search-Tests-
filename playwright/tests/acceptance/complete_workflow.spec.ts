import { test, expect } from '@playwright/test';

test('TS-025 Complete User Workflow', async ({ page }) => {

    // Open Infinity Search
    await page.goto('/');

    // Verify search box exists
    const searchBox = page.locator('#search_query');

    await expect(searchBox).toBeVisible();

    // Search for a topic
    await searchBox.fill('wolf');

    await searchBox.press('Enter');

    await page.waitForLoadState('networkidle');

    // Verify search results returned
    const results = page.locator('.toplink');

    await expect(results.first()).toBeVisible();

    const resultCount = await results.count();

    expect(resultCount).toBeGreaterThan(0);

    // Store current URL
    const searchResultsUrl = page.url();

    // Open first result
    const firstResult = results.first();

    await firstResult.click();

    // Verify navigation occurred
    await expect(page).not.toHaveURL(searchResultsUrl);

    // Return to search results
    await page.goBack();

    await expect(
        page.locator('.toplink').first()
    ).toBeVisible();

    // Return to homepage using logo
    await page.locator('#logo_img_result')
        .click();

    await page.waitForLoadState('networkidle');

    // Verify homepage loaded
    const homeSearchBox =
        page.locator('#search_query');

    await expect(homeSearchBox)
        .toBeVisible();

    // Theme controls
    const themeButton =
        page.locator(
            'button[onclick="toggleTheme();"]'
        );

    await expect(themeButton)
        .toBeVisible();

    const themeIcon =
        page.locator('#id-theme-image');

    const startingTheme =
        await themeIcon.getAttribute('src');

    // Change theme
    await themeButton.click();

    const endingTheme =
        await themeIcon.getAttribute('src');

    expect(endingTheme)
        .not.toEqual(startingTheme);

    // Search again
    await homeSearchBox.fill('wolf');

    await homeSearchBox.press('Enter');

    await page.waitForLoadState('networkidle');

    // Open Images tab
    await page.getByText('Images')
        .click();

    await page.waitForLoadState('networkidle');

    // Verify images displayed
    const imageResults =
        page.locator('img');

    await expect(
        imageResults.first()
    ).toBeVisible();

    const imageCount =
        await imageResults.count();

    expect(imageCount)
        .toBeGreaterThan(0);

    console.log(
        `Results Found: ${resultCount}`
    );

    console.log(
        `Images Found: ${imageCount}`
    );

});
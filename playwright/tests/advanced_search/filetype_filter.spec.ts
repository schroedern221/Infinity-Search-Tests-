import { test, expect } from '@playwright/test';

test('TS-023 Filetype Filter', async ({ page }) => {

    // Initial search
    await page.goto('/');

    const searchBox = page.locator('#search_query');

    await searchBox.fill('wolf');

    await searchBox.press('Enter');

    await page.waitForLoadState('networkidle');

    // Open Advanced Search
    await page.locator('#advanced_search_button')
        .click();

    // Open Parameters tab
    await page.locator(
        '#advanced_search_parameters_tab'
    ).click();

    // Verify filetype dropdown exists
    const fileType =
        page.locator('#filetype');

    await expect(fileType)
        .toBeVisible();

    // Select PDF
    await fileType.selectOption('pdf');

    // Verify PDF selected
    await expect(fileType)
        .toHaveValue('pdf');

    // Run advanced search
    await page.getByRole('button', {
        name: 'Search',
        exact: true
    }).click();

    await page.waitForLoadState('networkidle');

    // Verify results returned
    const results =
        page.locator('.toplink');

    await expect(
        results.first()
    ).toBeVisible();

    const resultCount =
        await results.count();

    expect(resultCount)
        .toBeGreaterThan(0);

    console.log(`PDF Results Found: ${resultCount}`);

});
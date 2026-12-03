import { test, expect } from '@playwright/test';

test('TS-024 Page Number Parameter', async ({ page }) => {

    // Initial search
    await page.goto('/');

    const searchBox = page.locator('#search_query');

    await searchBox.fill('wolf');

    await searchBox.press('Enter');

    await page.waitForLoadState('networkidle');

    // Open Advanced Search
    await page.locator('#advanced_search_button')
        .click();

    // Populate General Query
    const generalQuery =
        page.locator('#group-words-0');

    await expect(generalQuery)
        .toBeVisible();

    await generalQuery.fill('wolf');

    // Open Parameters tab
    await page.locator(
        '#advanced_search_parameters_tab'
    ).click();

    // Enter Page Number
    const pageNumberField =
        page.locator('input[name="page_number"]');

    await expect(pageNumberField)
        .toBeVisible();

    await pageNumberField.fill('2');

    await expect(pageNumberField)
        .toHaveValue('2');

    // Execute search
    await page.getByRole('button', {
        name: 'Search',
        exact: true
    }).click();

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

    console.log(`Page 2 Results Found: ${resultCount}`);

});
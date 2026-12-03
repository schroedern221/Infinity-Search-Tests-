import { test, expect } from '@playwright/test';

test('TS-022 Domain Filter', async ({ page }) => {

    // Initial search so Advanced Search becomes available
    await page.goto('/');

    const searchBox = page.locator('#search_query');

    await searchBox.fill('wolf');

    await searchBox.press('Enter');

    await page.waitForLoadState('networkidle');

    // Open Advanced Search
    await page.locator('#advanced_search_button')
        .click();

    // Switch to Parameters tab
    await page.locator(
        '#advanced_search_parameters_tab'
    ).click();

    // Fill domain filter
    const domainField = page.locator(
        'input[name="domain"]'
    );

    await expect(domainField)
        .toBeVisible();

    await domainField.fill(
        'wikipedia.org'
    );

    // Submit Advanced Search
    await page.getByRole('button', {
        name: 'Search',
        exact: true
    }).click();

    await page.waitForLoadState('networkidle');

    // Verify results exist
    const results =
        page.locator('.toplink');

    await expect(
        results.first()
    ).toBeVisible();

    const resultCount =
        await results.count();

    expect(resultCount)
        .toBeGreaterThan(0);

    console.log(`Results found: ${resultCount}`);

});
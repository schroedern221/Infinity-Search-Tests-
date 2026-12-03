import { test, expect } from '@playwright/test';

test('TS-022 Multiword Search Query', async ({ page }) => {

    await page.goto('/');

    const searchBox = page.locator('#search_query');

    await searchBox.fill('gray wolf habitat');

    await searchBox.press('Enter');

    await page.waitForLoadState('networkidle');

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
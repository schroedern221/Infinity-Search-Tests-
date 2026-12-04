import { test, expect } from '@playwright/test';

test('TS-028 Privacy Validation', async ({ page, context }) => {

    // Open Infinity Search
    await page.goto('/');

    // Perform search
    const searchBox = page.locator('#search_query');

    await searchBox.fill('wolf');

    await searchBox.press('Enter');

    await page.waitForLoadState('networkidle');

    // Verify results returned
    await expect(
        page.locator('.toplink').first()
    ).toBeVisible();

    // Capture cookies
    const cookies =
        await context.cookies();

    console.log(
        'Cookies:',
        JSON.stringify(cookies, null, 2)
    );

    // Verify no common tracking cookies exist
    for (const cookie of cookies) {

        const cookieName =
            cookie.name.toLowerCase();

        expect(cookieName)
            .not.toContain('_ga');

        expect(cookieName)
            .not.toContain('_gid');

        expect(cookieName)
            .not.toContain('_fbp');

        expect(cookieName)
            .not.toContain('analytics');

        expect(cookieName)
            .not.toContain('tracking');
    }

    // Capture Local Storage
    const localStorageItems =
        await page.evaluate(() => {

            const items: Record<string, string> = {};

            for (
                let i = 0;
                i < localStorage.length;
                i++
            ) {

                const key =
                    localStorage.key(i);

                if (key) {

                    items[key] =
                        localStorage.getItem(key)
                        || '';
                }
            }

            return items;
        });

    console.log(
        'Local Storage:',
        JSON.stringify(
            localStorageItems,
            null,
            2
        )
    );

    // Verify search query is not stored
    const storageContents =
        JSON.stringify(localStorageItems)
            .toLowerCase();

    expect(storageContents)
        .not.toContain('wolf');

    // Verify no obvious advertisements displayed
    const pageText =
        await page.locator('body')
            .textContent();

    expect(
        pageText?.toLowerCase() ?? ''
    ).not.toContain('sponsored');

    expect(
        pageText?.toLowerCase() ?? ''
    ).not.toContain('advertisement');

    expect(
        pageText?.toLowerCase() ?? ''
    ).not.toContain('ad choice');

    console.log(
        'Privacy validation completed successfully.'
    );

});
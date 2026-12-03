import { test, expect } from '@playwright/test';

test('TS-015 Apply Custom CSS', async ({ page }) => {

    await page.goto('/');

    const searchBox = page.locator('#search_query');

    await searchBox.fill('wolf');
    await searchBox.press('Enter');

    await page.locator('#dropdown-settings-button').click();

    await page.getByRole('link', {
        name: 'advanced'
    }).click();

    // Find CodeMirror editor
    const editor =
        page.locator('.CodeMirror');

    await expect(editor).toBeVisible();

    // Add CSS
    await editor.click();

    await page.keyboard.type(
        'body { background-color: rgb(255, 0, 0); }'
    );

    // Apply
    await page.getByRole('button', {
        name: 'Apply'
    }).first().click();

    await page.waitForTimeout(1000);

    const backgroundColor =
        await page.evaluate(() =>
            getComputedStyle(document.body)
                .backgroundColor
        );

    expect(backgroundColor)
        .toBe('rgb(255, 0, 0)');
});
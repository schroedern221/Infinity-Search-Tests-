import { test, expect } from '@playwright/test';

test('Theme Toggle', async ({ page }) => {

    await page.goto('/');

    const themeIcon = page.locator('#id-theme-image');

    await expect(themeIcon).toBeVisible();

    const initialIcon =
        await themeIcon.getAttribute('src');

    await themeIcon.click();

    await page.waitForTimeout(500);

    const updatedIcon =
        await themeIcon.getAttribute('src');

    expect(updatedIcon)
        .not
        .toEqual(initialIcon);

});
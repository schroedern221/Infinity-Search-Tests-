import { test, expect } from '@playwright/test';

test('Theme Setting Persists', async ({ page }) => {

    await page.goto('/');

    const themeIcon = page.locator('#id-theme-image');

    // Capture current icon
    const initialTheme =
        await themeIcon.getAttribute('src');

    // Change theme
    await themeIcon.click();

    await page.waitForTimeout(500);

    const changedTheme =
        await themeIcon.getAttribute('src');

    expect(changedTheme)
        .not
        .toEqual(initialTheme);

    // Reload page
    await page.reload();

    await page.waitForLoadState('networkidle');

    // Theme should remain the same after reload
    const persistedTheme =
        await themeIcon.getAttribute('src');

    expect(persistedTheme)
        .toEqual(changedTheme);
});
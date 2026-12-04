import { test, expect } from '@playwright/test';

test('sTheme Cycle', async ({ page }) => {

    await page.goto('/');

    const themeButton = page.locator(
        'button[onclick="toggleTheme();"]'
    );

    const themeIcon = page.locator('#id-theme-image');

    // Theme 1 - Light (Sun)
    const sunIcon = await themeIcon.getAttribute('src');

    expect(sunIcon).toContain('sun');

    // Theme 2 - Dark (Moon)
    await themeButton.click();

    const moonIcon = await themeIcon.getAttribute('src');

    expect(moonIcon).toContain('moon');

    // Theme 3 - Forest (Tree)
    await themeButton.click();

    const treeIcon = await themeIcon.getAttribute('src');

    expect(treeIcon).toContain('tree');

    // Theme 4 - Space (Spaceship)
    await themeButton.click();

    const rocketIcon = await themeIcon.getAttribute('src');

    expect(rocketIcon).toContain('rocket');

    // Back to Light
    await themeButton.click();

    const finalIcon = await themeIcon.getAttribute('src');

    expect(finalIcon).toContain('sun');
});
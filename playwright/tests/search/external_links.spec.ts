import { test, expect } from '@playwright/test';

test('TS-026 External Search Links', async ({ page }) => {

    // Search for wolf
    await page.goto('/');

    const searchBox = page.locator('#search_query');

    await searchBox.fill('wolf');

    await searchBox.press('Enter');

    await page.waitForLoadState('networkidle');

    // Wikipedia Results
    const wikipediaLink =
        page.locator('a[name="external_link_0"]');

    await expect(wikipediaLink)
        .toBeVisible();

    const wikipediaHref =
        await wikipediaLink.getAttribute('href');

    expect(wikipediaHref)
        .toContain('wikipedia');

    expect(wikipediaHref)
        .toContain('wolf');

    console.log(`Wikipedia: ${wikipediaHref}`);

    // Google Results
    const googleLink =
        page.locator('a[name="external_link_2"]');

    await expect(googleLink)
        .toBeVisible();

    const googleHref =
        await googleLink.getAttribute('href');

    expect(googleHref)
        .toContain('google');

    expect(googleHref)
        .toContain('wolf');

    console.log(`Google: ${googleHref}`);

    // GitLab Results
    const gitlabLink =
        page.locator('a[name="external_link_9"]');

    await expect(gitlabLink)
        .toBeVisible();

    const gitlabHref =
        await gitlabLink.getAttribute('href');

    expect(gitlabHref)
        .toContain('gitlab');

    expect(gitlabHref)
        .toContain('wolf');

    console.log(`GitLab: ${gitlabHref}`);

});
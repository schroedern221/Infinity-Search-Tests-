import { Page } from '@playwright/test';

export class HomePage {

    constructor(private page: Page) {}

    async open() {
        await this.page.goto('/');
    }

    async search(query: string) {

        await this.page
            .getByRole('textbox')
            .fill(query);

        await this.page.keyboard.press('Enter');
    }
}
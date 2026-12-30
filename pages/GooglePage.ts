
import { Page } from '@playwright/test';

export class GooglePage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigateToGoogle() {
        await this.page.goto('/');
    }

    async searchGoogle(searchText: string) {
        await this.page.locator('textarea[name="q"]').fill(searchText);
        await this.page.keyboard.press('Enter');
    }
}


import { test as base } from '@playwright/test';
import { GooglePage } from '../pages/GooglePage';

type MyFixtures = {
    googlePage: GooglePage;
};

export const test = base.extend<MyFixtures>({
    googlePage: async ({ page }, use) => {
        const googlePage = new GooglePage(page);

        await use(googlePage);
    },
});

export { expect } from '@playwright/test';

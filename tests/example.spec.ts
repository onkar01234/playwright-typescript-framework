
import { test, expect } from '../fixtures/BaseTest';
import googleData from '../test-data/googleData.json';
import { Logger } from '../utils/logger';

test.beforeEach(async ({ googlePage }, testInfo) => {
    Logger.info(`Starting test: ${testInfo.title}`);

    await googlePage.navigateToGoogle();

    Logger.info('Google website opened successfully');
});

test.afterEach(async ({}, testInfo) => {
    if (testInfo.status === testInfo.expectedStatus) {
        Logger.info(`Test passed: ${testInfo.title}`);
    } else {
        Logger.error(`Test failed: ${testInfo.title}`);
    }
});

for (const data of googleData.searchTests) {
    test(`@smoke Google search: ${data.searchText}`, async ({ googlePage }) => {
        Logger.info(`Searching for: ${data.searchText}`);

        await googlePage.searchGoogle(data.searchText);

        await expect(googlePage.page).toHaveURL(/search/);

        Logger.info('Search completed successfully');
    });
}

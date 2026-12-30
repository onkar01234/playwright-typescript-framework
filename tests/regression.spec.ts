
import { test, expect } from '../fixtures/BaseTest';
import googleData from '../test-data/googleData.json';
import { Logger } from '../utils/logger';

test.describe('Google Regression Tests', () => {

    for (const data of googleData.searchTests) {

        test(`@regression Verify search input: ${data.searchText}`, async ({ googlePage }) => {

            Logger.info(`Starting regression test: ${data.searchText}`);

            // Open Google
            await googlePage.navigateToGoogle();

            // Find search textbox
            const searchBox = googlePage.page.locator('textarea[name="q"]');

            // Enter search text without submitting
            await searchBox.fill(data.searchText);

            // Verify entered text
            await expect(searchBox).toHaveValue(data.searchText);

            Logger.info(`Regression test passed: ${data.searchText}`);
        });
    }
});

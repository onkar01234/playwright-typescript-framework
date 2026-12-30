
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

const environment = process.env.ENV || 'qa';

dotenv.config({ path: `.env.${environment}` });

export default defineConfig({
    testDir: './tests',

    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    workers: process.env.CI ? 1 : undefined,

    timeout: 30000,

    expect: {
        timeout: 5000,
    },

    reporter: [
        ['list'],
        ['html', { open: 'never' }],
    ],

    use: {
        baseURL: process.env.BASE_URL || 'https://www.google.com',
        headless: true,
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
        trace: 'on-first-retry',
    },

    projects: [
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] },
        },
        {
            name: 'firefox',
            use: { ...devices['Desktop Firefox'] },
        },
        {
            name: 'webkit',
            use: { ...devices['Desktop Safari'] },
        },
    ],

    outputDir: 'test-results/',
});

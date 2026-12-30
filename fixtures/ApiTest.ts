
import { test as base, expect, APIRequestContext } from '@playwright/test';
import { ApiHelper } from '../utils/api/ApiHelper';

type ApiFixtures = {
    apiContext: APIRequestContext;
    apiHelper: ApiHelper;
};

export const test = base.extend<ApiFixtures>({
    apiContext: async ({ playwright }, use) => {
        const apiBaseUrl = process.env.API_BASE_URL;

        if (!apiBaseUrl) {
            throw new Error('API_BASE_URL is missing from environment configuration');
        }

        const apiContext = await playwright.request.newContext({
    baseURL: apiBaseUrl,
    timeout: 30000,
    extraHTTPHeaders: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    ...(process.env.API_TOKEN
        ? { Authorization: `Bearer ${process.env.API_TOKEN}` }
        : {}),
},
        });

        await use(apiContext);
        await apiContext.dispose();
    },

    apiHelper: async ({ apiContext }, use) => {
        const apiHelper = new ApiHelper(apiContext);
        await use(apiHelper);
    },
});

export { expect };

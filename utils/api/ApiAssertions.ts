import { expect, APIResponse } from '@playwright/test';

export class ApiAssertions {
    static async expectStatus(
        response: APIResponse,
        expectedStatus: number
    ): Promise<void> {
        expect(response.status()).toBe(expectedStatus);
    }

    static async expectSuccess(response: APIResponse): Promise<void> {
        expect(response.ok()).toBeTruthy();
    }

    static async expectJson(response: APIResponse): Promise<void> {
        expect(response.headers()['content-type']).toContain('application/json');
    }
}
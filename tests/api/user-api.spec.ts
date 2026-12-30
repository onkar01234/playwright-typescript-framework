
import { test, expect } from '../../fixtures/ApiTest';

test('Verify GET user API', async ({ apiHelper }) => {
    const response = await apiHelper.get('/users/1');

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.id).toBe(1);
    expect(responseBody.name).toBeTruthy();
    expect(responseBody.email).toBeTruthy();
});

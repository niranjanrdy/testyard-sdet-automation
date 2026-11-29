import {test, expect} from '@playwright/test';
import { AuthPage } from '../pages/AuthPage';
// Public demo credentials provided by TestYard
const DEMO_USER = {
    email: 'practice@testyard.dev',
    password : 'SecretPass1!'
};
/**
 * Test Case ID: TC_AUTH_001
 * Test Scenario: Verify succesful user Login and Logout functionality
 *
 * Preconditions:
 * - TestYard authentication page is accessible.
 * - The public demo account  is available
 *
 * Expected Results:
 * - User should be able to login successfully with valid credentials.
 * - Authenticated profile displays the correct email.
 * - User should be able to logout successfully.
 * - Protected profile is no longer visible.
 */
test(
    'TC_AUTH_001 - Verify successful login and logout',
    async ({page}) => {
    // Initialize the reusable Page Object
    const authPage = new AuthPage(page);
    await test.step('Navigate to authentication page', async () => {
        await authPage.open();
    });
    await test.step('Login using valid demo credentials ', async () => {
        await authPage.login(DEMO_USER);
    });
    await test.step('Verify authenticated user profile', async () => {
        await expect(authPage.profileEmail).toBeVisible();
        await expect(authPage.profileEmail).toHaveText(DEMO_USER.email);
    });
    await test.step('Logout from the application', async ()=> {
        await authPage.logout();
    });
    await test.step('Verify successful logout', async ()=>{
        await expect(authPage.loginSubmit).toBeVisible();
        await expect(authPage.profileEmail).toHaveCount(0);
    });
});
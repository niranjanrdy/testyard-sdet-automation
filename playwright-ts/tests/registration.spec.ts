import {test, expect} from '@playwright/test';
import {AuthPage} from '../pages/AuthPage';
import {createTestAccount} from '../test-data/accounts';
test(
    'TC_AUTH_002 - Register a new account and login successfully',
    async ({page}) => {
        // A new account is generated for every test execution.
        const account = createTestAccount();
        const authPage = new AuthPage(page);
        await test.step('Open the registration page', async () => {
            await authPage.open();
        });
        await test.step('Register a new user', async () => {
            await authPage.register(account);
            await expect(authPage.registrationSuccess)
                .toContainText('Account created');
        });
        await test.step('Login using registered credentials', async () => {
            await authPage.login(account);
            await expect(authPage.profileEmail)
                .toBeVisible();
            await expect(authPage.profileEmail)
                .toHaveText(account.email);
        });
    await test.step('Logout and verify session ends', async () => {
        await authPage.logout();
        await expect(authPage.loginSubmit)
            .toBeVisible();
        await expect(authPage.profileEmail)
            .toHaveCount(0);
        });
    }
);
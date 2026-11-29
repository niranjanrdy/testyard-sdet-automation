import type {Page, Locator} from '@playwright/test';
import type {TestAccount} from '../test-data/accounts';
export class AuthPage {
    readonly registrationSuccess: Locator;
    readonly profileEmail: Locator;
    readonly loginSubmit: Locator;
    constructor(private readonly page: Page) {
        this.registrationSuccess = page
        .getByTestId('register-msg')
        .getByTestId('msg-success');
        this.profileEmail = page.getByTestId('profile-email');
        this.loginSubmit = page.getByTestId('login-submit');
    }
    // Navigate to the authentication application
    async open(): Promise<void> {
        await this.page.goto(
            'https://testyard.onrender.com/practice/auth'
        );
    }
    // Register a user dynamically generated account data.
    async register(
        account: TestAccount  & {confirmPassword?: string}
    ): Promise<void> {
        await this.page.getByTestId('tab-register').click();
        await this.page.getByTestId('register-name')
        .fill(account.name);
        await this.page.getByTestId('register-email')
        .fill(account.email);
        await this.page.getByTestId('register-password')
        .fill(account.password);
        await this.page.getByTestId('register-confirm')
        .fill(account.confirmPassword?? account.password);
        await this.page.getByTestId('register-submit').click();
    }
    // Reusable login operation for future tests.
    async login(
        account: Pick<TestAccount, 'email' | 'password'>
    ): Promise<void> {
        await this.page.getByTestId('tab-login').click();
        await this.page.getByTestId('login-email')
        .fill(account.email);
        await this.page.getByTestId('login-password')
        .fill(account.password);
        await this.page.getByTestId('login-submit').click();
    }
    // Reusable logout operation
    async logout(): Promise<void> {
        await this.page.getByTestId('logout').click();
    }
}
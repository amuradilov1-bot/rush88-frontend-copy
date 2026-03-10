import { Page, Locator } from '@playwright/test';

export class AccountRegisterModal {
  readonly page: Page;
  readonly signUpText: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly emailButton: Locator;
  readonly phoneButton: Locator;
  readonly lastSubmitButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.signUpText = page.getByText('Sign Up')
    this.emailInput = page.getByTestId('account-auth-email-input');
    this.passwordInput = page.getByTestId('account-auth-password-input');
    this.emailButton = page.getByTestId('account-auth-login-method-email-button')
    this.phoneButton = page.getByTestId('account-auth-login-method-phone-button')
    this.lastSubmitButton = page.locator('button[type="submit"]').last()
  }

  async goto() {
    await this.page.goto('/account/register');
  }

  async registerByEmail(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.lastSubmitButton.click();
  }
}
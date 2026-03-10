import { test, expect } from '@playwright/test';
import { AccountRegisterModal } from '../pages/account.register.page';
import { AccountVerificationCodeModal } from '../pages/account.verification.code.page';
import { mockRegister } from '../mocks/register.mock';
import { mockCode } from '../mocks/send.code.mock';

test.describe('account register modal', () => {
  let accountRegisterPage: AccountRegisterModal;
  let accountVerificationCodeModal: AccountVerificationCodeModal;

  test.beforeEach(async ({ page }) => {
    accountRegisterPage = new AccountRegisterModal(page)
    accountVerificationCodeModal = new AccountVerificationCodeModal(page)
    await accountRegisterPage.goto();
  });

  test('sign up text is visible', async ({ page }) => {
    await expect(accountRegisterPage.signUpText).toBeVisible();
  });

  test('email input is visible', async ({ page }) => {
    await expect(accountRegisterPage.emailInput).toBeVisible();
  });

  test('password input is visible', async ({ page }) => {
    await expect(accountRegisterPage.passwordInput).toBeVisible();
  });

  test('Register with email button is visible', async ({ page }) => {
    await expect(accountRegisterPage.emailButton).toBeVisible();
  });

  test('Register with phone button is visible', async ({ page }) => {
    await expect(accountRegisterPage.phoneButton).toBeVisible();
  });

  test('register flow with code step', async ({ page }) => {
    const testEmail = `test-${Math.random().toString(36).slice(2)}@email.com`;
    const fakeToken = 'fake-jwt-token-123';

    await page.route('**/api/register', route => {
      const postData = route.request().postDataJSON();
      expect(postData.email).toBe(testEmail);

      mockRegister(route, { token: fakeToken });
    });

    await accountRegisterPage.registerByEmail(testEmail, 'Haslo123!');
    await expect(accountVerificationCodeModal.codeInputField).toBeVisible();

    await page.route('**/api/code', route => {
      mockCode(route, fakeToken);
    });

    await accountVerificationCodeModal.codeInputField.fill('123456');

    // TODO: add assertions for the verification step.
    // Currently unable to complete the flow because the verification email is not received.
  });
  
  });
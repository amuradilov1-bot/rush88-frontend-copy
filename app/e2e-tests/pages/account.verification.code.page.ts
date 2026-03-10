import { Page, Locator } from '@playwright/test';

export class AccountVerificationCodeModal{
    readonly page: Page;
    readonly codeInputField: Locator;

    constructor(page: Page) {
        this.page = page;
        this.codeInputField = page.getByTestId("account-verification-code-input")
    }

}
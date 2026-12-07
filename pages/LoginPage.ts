import { expect, type Page } from '@playwright/test';

/**
 * The sign-in screen. Every other page needs a signed-in session,
 * so each test file starts by using this page object.
 */
export class LoginPage {
  constructor(private readonly page: Page) {}

  async open() {
    await this.page.goto('/index.html');
  }

  async signIn(email = 'omar@example.com', password = 'demo-password') {
    await this.page.getByLabel('Email').fill(email);
    await this.page.getByLabel('Password').fill(password);
    await this.page.getByRole('button', { name: 'Sign in' }).click();
    await expect(this.page).toHaveURL(/dashboard\.html$/);
  }
}
